//NOTE: This is temporary build translations file for creating combined translations JSON file. This would go away once CMS is inplaced
const fs = require('fs');
const path = require('path');
// Specify the directory to start reading JSON files. Anchored to this file rather than the CWD, so
// the script reads and writes the same tree whatever directory npm was invoked from, and so every
// path below has a fixed root to be checked against.
const directoryPath = fs.realpathSync(path.resolve(__dirname, '../../src/translations'));

/**
 * Names here come off the filesystem, and this script deletes and rewrites files. Resolve each one
 * and assert it stays inside src/translations rather than acting on wherever the walk landed.
 *
 * realpathSync, not path.resolve: resolve() is lexical, so a symlinked JSON file or sub-directory
 * would pass a string comparison and still be read - or overwritten - through the link.
 */
function resolveInTranslations(...segments) {
    const abs = path.resolve(directoryPath, ...segments);

    let real;
    try {
        real = fs.realpathSync(abs);
    } catch (error) {
        // The generated <locale>.json does not exist yet, so canonicalise its parent instead -
        // that is the part a symlink could redirect.
        real = path.join(fs.realpathSync(path.dirname(abs)), path.basename(abs));
    }

    if (real !== directoryPath && !real.startsWith(directoryPath + path.sep)) {
        throw new Error(`refusing to touch a path outside src/translations: ${abs}`);
    }
    return real;
}

// Function to recursively read files from a directory
function readFiles(dir, filelist = {}) {
    const dirKey = path.basename(dir);
    const files = fs.readdirSync(dir);
    filelist[dirKey] = {};

    files.forEach(file => {
        const filepath = resolveInTranslations(dir, file);
        const stats = fs.statSync(filepath);

        if (stats.isDirectory()) {
            filelist[dirKey][file] = {};
            readFiles(filepath, filelist[dirKey]);
        } else if (path.extname(file) === '.json') {
            const fileKey = path.basename(filepath, '.json');
            filelist[dirKey][fileKey] = JSON.parse(fs.readFileSync(filepath, 'utf8'));
        }
    });

    return filelist;
}

function buildtranslations(directoryPath) {
    const folders = fs.readdirSync(directoryPath);

    folders.forEach((folder) => {
        const filepath = resolveInTranslations(folder);
        const stats = fs.statSync(filepath);
        const baseDirectory = path.basename(filepath);
        if (stats.isDirectory()) {
            const indexPath = resolveInTranslations(`${baseDirectory}.json`);
            // Check if index.json exists, and delete it if it does
            if (fs.existsSync(indexPath)) {
                fs.unlinkSync(indexPath);
                console.log(`Existing ${baseDirectory}.json file deleted.`);
            }
            // Call the function to read files and compile them into one object
            const jsonHierarchy = readFiles(path.join(directoryPath, baseDirectory));
            //console.log("hello", fs.statSync(path.join(directoryPath, 'index.json')));
            fs.writeFileSync(indexPath, JSON.stringify(jsonHierarchy, null, 2));
            console.log(`${baseDirectory}.json created successfully.`);
        }
    });
}

buildtranslations(directoryPath);
