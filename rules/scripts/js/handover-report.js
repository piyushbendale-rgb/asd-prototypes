// PROTOTYPE: new. Writes the generated half of the dev handover into handover/:
//   code-map.md      every file in src/ compared with the console commit it was copied from
//   api-contract.md  every route the mock API answers, matched to the console's API code, with a sample response
// Run from rules/:  npm run handover   (needs ../management-console, or CONSOLE_DIR=<path>)
// Read-only on the console: it only runs git ls-tree / show / grep / diff there.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const ts = require('typescript');

const ROOT = path.resolve(__dirname, '../..');
const CONSOLE = path.resolve(process.env.CONSOLE_DIR || path.join(ROOT, '../management-console'));
const OUT_DIR = path.join(ROOT, 'handover');

const git = (cwd, args, input) =>
    execFileSync('git', ['-C', cwd, ...args], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, input });
const gitOrEmpty = (cwd, args) => {
    try {
        return git(cwd, args);
    } catch {
        return '';
    }
};
const lines = (text) => text.split(/\r?\n/).filter(Boolean);

if (!fs.existsSync(path.join(CONSOLE, '.git'))) {
    console.error(`No console checkout at ${CONSOLE}. Set CONSOLE_DIR to the management-console folder.`);
    process.exit(1);
}

const manifest = fs.readFileSync(path.join(ROOT, 'COPIED_FROM_CONSOLE.md'), 'utf8');
const COMMIT = (manifest.match(/Source commit: \*\*`([0-9a-f]+)`\*\*/) || [])[1];
if (!COMMIT) {
    console.error('Could not read the source commit from COPIED_FROM_CONSOLE.md.');
    process.exit(1);
}
const CONSOLE_HEAD = git(CONSOLE, ['rev-parse', '--short', 'HEAD']).trim();
const PROTO_HEAD = gitOrEmpty(ROOT, ['rev-parse', '--short', 'HEAD']).trim();
const PROTO_DIRTY = gitOrEmpty(ROOT, ['status', '--porcelain', '--', 'src']).trim() !== '';

// ---------------------------------------------------------------- code map

// The console side: src/ at the copy commit. Pages and tests were never copied, so they don't count as removed.
const consoleBlobs = new Map(
    lines(git(CONSOLE, ['ls-tree', '-r', COMMIT, '--', 'src'])).map((line) => {
        const [meta, file] = line.split('\t');
        return [file, meta.split(' ')[2]];
    })
);
const isTestPath = (file) => /(^|\/)tests?\//.test(file) || /\.test\.tsx?$/.test(file);

// The prototype side: tracked and untracked (not ignored) files, hashed the way git would store them.
const protoFiles = lines(git(ROOT, ['ls-files', '--cached', '--others', '--exclude-standard', '--', 'src']))
    .filter((file) => fs.existsSync(path.join(ROOT, file)));
const protoHashes = lines(git(ROOT, ['hash-object', '--stdin-paths'], protoFiles.join('\n') + '\n'));

// Files that differ only in line endings (the console stores some with CRLF) count as unchanged.
const sameIgnoringLineEndings = (file) => {
    try {
        const normalise = (text) => text.replace(/\r\n/g, '\n');
        return normalise(git(CONSOLE, ['show', `${COMMIT}:${file}`])) === normalise(fs.readFileSync(path.join(ROOT, file), 'utf8'));
    } catch {
        return false;
    }
};

const NEVER_LIFT = (file) => file.startsWith('src/prototype/') || file === 'src/pages/index.tsx';
const unchanged = [];
const modified = [];
const created = [];
protoFiles.forEach((file, i) => {
    const consoleHash = consoleBlobs.get(file);
    if (!consoleHash || NEVER_LIFT(file)) created.push(file);
    else if (consoleHash === protoHashes[i] || sameIgnoringLineEndings(file)) unchanged.push(file);
    else modified.push(file);
});
const protoSet = new Set(protoFiles);
const removed = [...consoleBlobs.keys()].filter(
    (file) => !protoSet.has(file) && !file.startsWith('src/pages/') && !isTestPath(file)
);

const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
// The first `PROTOTYPE:` comment in a file and the comment lines that continue it, shortened to one sentence.
const header = (file) => {
    const fileLines = read(file).split(/\r?\n/);
    const at = fileLines.findIndex((line) => /\/\/\s*PROTOTYPE:|\/\*\s*PROTOTYPE:/.test(line));
    if (at < 0) return null;
    const parts = [fileLines[at].replace(/^.*PROTOTYPE:\s*/, '')];
    for (let i = at + 1; i < fileLines.length && /^\s*\/\/(?!\s*PROTOTYPE)/.test(fileLines[i]); i++) {
        parts.push(fileLines[i].replace(/^\s*\/\/\s?/, ''));
    }
    const text = parts.join(' ')
        .replace(/\s*\*\/\s*$/, '')
        .replace(/^modified from management-console@\w+\s*(\([^)]*\))?\s*[—-]?\s*/, '')
        .replace(/^new( route)?\s*[—-]\s*/, '')
        .trim();
    const sentence = text.match(/^.*?[.;](\s|$)/);
    const short = sentence ? sentence[0].trim() : text;
    return short.length > 200 ? `${short.slice(0, 197)}…` : short;
};

// The "Modified" table in COPIED_FROM_CONSOLE.md, for files that can't carry a comment (JSON).
const manifestNotes = new Map(
    [...manifest.matchAll(/^\|\s*`([^`]+)`(?:,\s*`([^`]+)`)?\s*\|\s*(.+?)\s*\|$/gm)].flatMap((row) =>
        [row[1], row[2]].filter(Boolean).map((file) => [file, row[3]])
    )
);
const noteFor = (file) => header(file) || manifestNotes.get(file) || manifestNotes.get(file.replace(/^src\/navlist\/navigation-superuser/, 'src/navlist/navigation-non-superuser'));

const importsPrototype = (file) => /\.(tsx?|jsx?)$/.test(file) && /from ['"]@\/prototype\//.test(read(file));
// Fixed sample data and links the screens read directly; in production these come from the backend or the help centre.
const isStaticData = (file) => /(preview-data|knowledge-base)\.ts$/.test(file);

// New files fall in three groups: lift as they are, lift after swapping the prototype parts, never lift.
const neverLift = created.filter(NEVER_LIFT);
const liftWithEdits = created.filter((file) => !NEVER_LIFT(file) && (importsPrototype(file) || isStaticData(file)));
const liftAsIs = created.filter((file) => !NEVER_LIFT(file) && !liftWithEdits.includes(file));
const editNote = (file) => (/knowledge-base/.test(file)
    ? 'Placeholder help links: swap in the article for each rule type'
    : isStaticData(file)
    ? 'Static sample data: replace with backend data (see api-contract.md)'
    : 'Imports `@/prototype/`: swap for the console equivalent');

// For changed translation files, the keys that were added or reworded.
const flatten = (value, prefix = '', out = {}) => {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
        Object.entries(value).forEach(([key, inner]) => flatten(inner, prefix ? `${prefix}.${key}` : key, out));
    } else {
        out[prefix] = value;
    }
    return out;
};
const translationDiff = (file) => {
    try {
        const before = flatten(JSON.parse(git(CONSOLE, ['show', `${COMMIT}:${file}`])));
        const after = flatten(JSON.parse(read(file)));
        return {
            added: Object.keys(after).filter((key) => !(key in before)),
            changed: Object.keys(after).filter((key) => key in before && before[key] !== after[key]),
            removed: Object.keys(before).filter((key) => !(key in after)),
        };
    } catch {
        return null;
    }
};
const countKeys = (file) => {
    try {
        return Object.keys(flatten(JSON.parse(read(file)))).length;
    } catch {
        return 0;
    }
};

// Console files that changed after the copy commit and that the prototype also touches: these need a re-merge.
const drift = COMMIT === CONSOLE_HEAD ? [] : lines(git(CONSOLE, ['diff', '--name-only', COMMIT, 'HEAD', '--', 'src']));
const driftTouched = drift.filter((file) => modified.includes(file));

const topFolder = (file) => file.split('/').slice(0, 3).join('/');
const groupCount = (files) => {
    const counts = {};
    files.forEach((file) => {
        counts[topFolder(file)] = (counts[topFolder(file)] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
};
const code = (text) => `\`${text}\``;
const cell = (text) => String(text).replace(/\|/g, '\\|');

const stamp = [
    `Generated by \`npm run handover\` on ${new Date().toISOString().slice(0, 10)}. Do not edit by hand.`,
    '',
    `- Prototype commit: ${code(PROTO_HEAD || 'none')}${PROTO_DIRTY ? ' **plus uncommitted changes in src/**' : ''}`,
    `- Copied from console commit: ${code(COMMIT)}`,
    `- Console checkout now at: ${code(CONSOLE_HEAD)}${COMMIT === CONSOLE_HEAD ? ' (same, no drift)' : ` (**${drift.length} files in src/ changed since the copy**)`}`,
    '',
];

const codeMap = [
    '# Code map',
    '',
    ...stamp,
    '| Group | Files | What engineers do |',
    '|---|---|---|',
    `| [1. Lift as-is](#1-lift-as-is) | ${liftAsIs.length} | Copy to the same path in the console |`,
    `| [2. Lift with edits](#2-lift-with-edits) | ${liftWithEdits.length} | Copy, then replace the \`@/prototype/\` import (usually SSR props or fixtures) |`,
    `| [3. Reconcile](#3-reconcile-console-files-we-changed) | ${modified.length} | Console files we changed: merge the change on purpose, don't overwrite |`,
    `| [4. Never lift](#4-never-lift) | ${neverLift.length} | The fake backend and review tools |`,
    `| [5. Removed](#5-removed-from-the-copy) | ${removed.length} | Console files deleted in the prototype: keep them in the console |`,
    `| Unchanged | ${unchanged.length} | Identical to the console: nothing to do |`,
    '',
];

if (driftTouched.length) {
    codeMap.push(
        '## Needs a re-merge first',
        '',
        'The console changed these files after the copy, and the prototype changed them too:',
        '',
        ...driftTouched.map((file) => `- ${code(file)}`),
        ''
    );
}

// mode: 'plain' (no notes), 'note' (header if any), 'edit' (what to change), 'required' (flag a missing header)
const fileTable = (files, mode) => {
    if (!files.length) return ['None.', ''];
    if (mode === 'plain') return ['| File |', '|---|', ...files.map((file) => `| ${code(file)} |`), ''];
    const head = mode === 'edit' ? '| File | What to change | Note |\n|---|---|---|' : '| File | Note |\n|---|---|';
    return [
        head,
        ...files.map((file) => {
            const note = noteFor(file);
            const shown = note ? cell(note) : mode === 'required' ? '**Undocumented change: no PROTOTYPE header or manifest row**' : '';
            return mode === 'edit' ? `| ${code(file)} | ${editNote(file)} | ${shown} |` : `| ${code(file)} | ${shown} |`;
        }),
        '',
    ];
};

const translationNotes = (files) => {
    const out = [];
    files.filter((file) => file.startsWith('src/translations/') && file.endsWith('.json')).forEach((file) => {
        const diff = consoleBlobs.has(file) ? translationDiff(file) : null;
        if (diff) {
            out.push(`- ${code(file)}: ${diff.added.length} added, ${diff.changed.length} reworded, ${diff.removed.length} removed`);
            [['added', diff.added], ['reworded', diff.changed], ['removed', diff.removed]].forEach(([label, keys]) => {
                if (keys.length) out.push(`  - ${label}: ${keys.map(code).join(', ')}`);
            });
        } else {
            out.push(`- ${code(file)}: new file, ${countKeys(file)} keys`);
        }
    });
    return out;
};

codeMap.push(
    '## 1. Lift as-is',
    '',
    'New files at console paths with no prototype dependencies.',
    '',
    ...fileTable(liftAsIs, "note"),
    '## 2. Lift with edits',
    '',
    'New files that import from `src/prototype/` or hold fixed sample data. Swap those parts for the real thing',
    '(for pages: `withSSRInterceptors` instead of `rulesPageProps`).',
    '',
    ...fileTable(liftWithEdits, "edit"),
    '## 3. Reconcile: console files we changed',
    '',
    'Each should carry a `// PROTOTYPE:` header (or a row in COPIED_FROM_CONSOLE.md for JSON) saying why. A file marked',
    '**Undocumented change** has neither: diff it against the console before merging.',
    '',
    ...fileTable(modified, "required"),
    '### Copy changes',
    '',
    ...translationNotes([...modified, ...created]),
    '',
    '## 4. Never lift',
    '',
    'Fake backend, fake session and the review panel. The fixtures are still useful: they show the data shape the',
    'screens expect (see `api-contract.md`).',
    '',
    ...fileTable(neverLift, "note"),
    '## 5. Removed from the copy',
    '',
    ...fileTable(removed, "plain"),
    '## Unchanged (by folder)',
    '',
    '| Folder | Files |',
    '|---|---|',
    ...groupCount(unchanged).map(([folder, count]) => `| ${code(folder)} | ${count} |`),
    ''
);

// ---------------------------------------------------------------- API contract

const routerSource = read('src/prototype/mock-api/router.ts');

// Each route as { methods, pattern, handler text }. A route starts at `method: 'GET', pattern: /…/` (or
// `method, pattern:` inside a `[...methods].map`), and its handler runs until the next route starts.
const routesSource = routerSource.slice(routerSource.indexOf('const routes'), routerSource.indexOf('const statusText'));
const starts = [...routesSource.matchAll(/method(?::\s*'(\w+)')?,\s*pattern:\s*\/(.+?)\/,/g)];
const routes = starts.map((start, i) => {
    const handler = routesSource.slice(start.index + start[0].length, starts[i + 1] ? starts[i + 1].index : undefined);
    let methods = [start[1]];
    if (!start[1]) {
        // `...(['POST', 'PATCH'] as Array<Method>).map((method) => ({ method, pattern: … }))`
        const before = routesSource.slice(0, start.index);
        const list = before.slice(before.lastIndexOf('...([')).match(/\[([^\]]+)\]/);
        methods = list ? list[1].split(',').map((m) => m.trim().replace(/'/g, '')) : ['?'];
    }
    return { methods, pattern: start[2], handler };
});

// The fixtures module has no imports, so it can be transpiled and loaded here to print sample responses.
const loadFixtures = () => {
    const source = read('src/prototype/fixtures/index.ts');
    const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } });
    const module = { exports: {} };
    new Function('module', 'exports', outputText)(module, module.exports);
    return module.exports;
};
let fx = {};
try {
    fx = loadFixtures();
} catch (error) {
    console.warn(`Could not load fixtures for sample responses: ${error.message}`);
}

// Keeps samples short: two items per array, long strings cut.
const trim = (value, depth = 0) => {
    if (Array.isArray(value)) {
        const head = value.slice(0, 2).map((item) => trim(item, depth + 1));
        return value.length > 2 ? [...head, `… ${value.length - 2} more`] : head;
    }
    if (value && typeof value === 'object') {
        if (depth > 5) return '{…}';
        return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, trim(inner, depth + 1)]));
    }
    return value;
};
const sampleFor = (route) => {
    // The status routes answer through helpers that advance a run; their sample is the fixture they return.
    const name = /advanceUpdate/.test(route.handler) ? 'systemStatus'
        : /advanceSalesPull/.test(route.handler) ? 'salesExtraction'
            : (route.handler.match(/fx\.(\w+)/) || [])[1];
    if (!name || !(name in fx)) return null;
    const value = fx[name];
    if (typeof value !== 'function') return { name, value };
    try {
        const arg = name === 'productLookup' ? ['SKU-1001'] : name === 'searchProducts' ? 'leggings' : fx.SITE_ID;
        return { name, value: name === 'searchProducts' ? value(arg, 2) : value(arg) };
    } catch {
        return { name, value: '(computed)' };
    }
};

// Turns a router regex into a grep for the console's URL template, e.g. sites\/[^/]+\/status$ → sites/${…}/status
const toConsoleGrep = (pattern) => pattern
    .replace(/^\\\//, '')
    .replace(/\(\[\^\/\]\+\)|\[\^\/\]\+/g, '__VAR__')
    .replace(/\\\//g, '/')
    .replace(/\\\./g, '\\.')
    .replace(/\$$/, '__END__')
    .replace(/__VAR__/g, '\\$\\{[^}]*\\}')
    .replace(/__END__/g, "([`'\"?]|$)");
const consoleUsages = (pattern) => {
    const regex = toConsoleGrep(pattern);
    const hits = lines(gitOrEmpty(CONSOLE, ['grep', '-n', '-E', regex, COMMIT, '--', 'src/services', 'src/store']));
    return hits.map((hit) => hit.replace(`${COMMIT}:`, '')).filter((hit) => !/\.test\.tsx?:/.test(hit));
};

const readablePath = (pattern) => pattern
    .replace(/\(\[\^\/\]\+\)|\[\^\/\]\+/g, '{id}')
    .replace(/\\\//g, '/')
    .replace(/\\\./g, '.')
    .replace(/\$$/, '');

// Behaviour the router fakes beyond returning a fixture, which a real backend has to provide.
const behaviourNotes = (route) => {
    const notes = [];
    if (/advanceUpdate/.test(route.handler)) notes.push('Status walks through steps by elapsed time after a start (`fixtures.UPDATE_STEPS`, ~19 s).');
    if (/advanceSalesPull/.test(route.handler)) notes.push('Queued → Running → Finished over ~7 s after a start.');
    if (/startedAt = Date\.now/.test(route.handler)) notes.push('Starts a run that the status endpoint then reports on.');
    if (/fields/.test(route.handler)) notes.push('Answers only the `?fields=` asked for. Each rule slice asks for its own field.');
    if (/Object\.assign\(fx\.personalizationSettings/.test(route.handler)) notes.push('Merges the sent top-level keys into the document.');
    if (/SERVER_ERROR/.test(route.handler)) notes.push('Prototype panel can make rule-list reads fail with 500.');
    if (/ruleData === 'empty'|withEmptyLists|EMPTY_/.test(route.handler)) notes.push('Prototype panel "No rules yet" empties it.');
    return notes;
};

const isShellRoute = (pattern) => /translations|users|core\\\/sites\$|core\\\/sites\\\/\(\[\^\/\]\+\)\$|feeds|featurePermissions|searchConfigurations|fields|secrets|notifications/.test(pattern);

const contract = [
    '# API contract',
    '',
    ...stamp,
    'Every request the prototype answers, from `src/prototype/mock-api/router.ts`. **Console usage** is where the console',
    'already calls the same URL (searched in `src/services` and `src/store` at the copy commit). A route with no usage is',
    '**new and needs backend work**. Samples come from `src/prototype/fixtures`: invented, so backend must confirm',
    'every shape before it counts as a contract.',
    '',
];

const routeBlock = (route) => {
    const usages = consoleUsages(route.pattern);
    const sample = sampleFor(route);
    const out = [
        `### ${route.methods.join(' / ')} ${code(readablePath(route.pattern))}`,
        '',
        usages.length
            ? `**Exists in console.** ${usages.slice(0, 3).map((hit) => code(hit.split(':').slice(0, 2).join(':'))).join(', ')}${usages.length > 3 ? ` and ${usages.length - 3} more` : ''}`
            : '**NEW: not called anywhere in the console. Needs backend work.**',
        '',
    ];
    behaviourNotes(route).forEach((note) => out.push(`- ${note}`));
    if (behaviourNotes(route).length) out.push('');
    if (sample && route.methods.includes('GET')) {
        if (sample.name === 'personalizationSettings') {
            out.push('Fields served (one per rule slice):', '');
            Object.entries(sample.value).forEach(([field, value]) => {
                out.push(`<details><summary>${code(field)}</summary>`, '', '```json', JSON.stringify(trim(value), null, 2), '```', '', '</details>', '');
            });
        } else {
            out.push('<details><summary>Sample response</summary>', '', '```json', JSON.stringify(trim(sample.value), null, 2), '```', '', '</details>', '');
        }
    }
    return out;
};

const featureRoutes = routes.filter((route) => !isShellRoute(route.pattern));
const shellRoutes = routes.filter((route) => isShellRoute(route.pattern));
const newCount = featureRoutes.filter((route) => consoleUsages(route.pattern).length === 0).length;

contract.push(
    `**${featureRoutes.length} feature routes, ${newCount} new.** Shell routes (user, sites, permissions…) are listed at the end.`,
    '',
    '## Feature routes',
    '',
    ...featureRoutes.flatMap(routeBlock),
    '## Data the screens use that no endpoint serves',
    '',
    'Static files the screens read directly. In production this data has to come from the backend:',
    '',
    ...protoFiles
        .filter((file) => /preview-data\.ts$|knowledge-base\.ts$/.test(file))
        .map((file) => `- ${code(file)}: ${(header(file) || '').replace(/^new\s*[—-]\s*/, '')}`),
    '',
    '## Shell routes',
    '',
    'Already served by the console backend. Listed so nothing is missed:',
    '',
    ...shellRoutes.map((route) => `- ${route.methods.join(' / ')} ${code(readablePath(route.pattern))}`),
    ''
);

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUT_DIR, 'code-map.md'), codeMap.join('\n'));
fs.writeFileSync(path.join(OUT_DIR, 'api-contract.md'), contract.join('\n'));

console.log(`handover/code-map.md: ${liftAsIs.length} lift, ${liftWithEdits.length} lift with edits, ${modified.length} reconcile, ${neverLift.length} never lift, ${removed.length} removed`);
console.log(`handover/api-contract.md: ${routes.length} routes (${featureRoutes.length} feature, ${newCount} new)`);
if (PROTO_DIRTY) console.log('Note: src/ has uncommitted changes. Commit before tagging the handover.');
