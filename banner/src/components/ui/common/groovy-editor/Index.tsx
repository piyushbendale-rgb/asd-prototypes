import AceEditor from 'react-ace';
import 'ace-builds/src-noconflict/mode-groovy';
import 'ace-builds/src-noconflict/theme-github';
import ace from 'ace-builds/src-noconflict/ace';
import React, { useEffect, useRef } from 'react';
import 'ace-builds/src-noconflict/keybinding-vim';
import 'ace-builds/src-noconflict/keybinding-emacs';
import 'ace-builds/src-noconflict/ext-language_tools';
import { Box } from '@/components/ui/common/groovy-editor/styles/Index.style';

const Search = ace.require('ace/search').Search;

ace.config.set('basePath', '/js/ace');
ace.config.set('modePath', '/js/ace');
ace.config.set('themePath', '/js/ace');
ace.config.set('workerPath', '/js/ace');

const GroovyEditor: React.FC<
    {
        searchTerm?: string,
        script: string,
        readonly?: boolean,
        handleChange?: (_newValue: string) => void;
    }
> = (
    {
        searchTerm,
        script,
        readonly,
        handleChange
    }
) => {

        const ref = useRef<any>(null);

        useEffect(() => {
            if (searchTerm && searchTerm?.trim()?.length > 0) {
                const editor = ref.current?.editor;
                const session = editor.getSession();
                const search = new Search();

                search.set({
                    needle: searchTerm.trim(),
                    caseSensitive: false,
                    wholeWord: false,
                    regExp: false,
                });

                const range = search.find(session);
                if (range) {
                    editor.scrollToLine(range.start.row, true, true, () => { });
                    editor.selection.setSelectionRange(range, false);
                }
            }
        }, [searchTerm]);

        return (
            <Box>
                <AceEditor
                    ref={ref}
                    mode='groovy'
                    value={script}
                    theme='textmate'
                    name='groovyEditor'
                    readOnly={readonly}
                    onChange={handleChange}
                    editorProps={{ $blockScrolling: true }}
                    setOptions={{
                        showLineNumbers: true,
                        tabSize: 4,
                    }}
                />
            </Box>
        );
    };

export default GroovyEditor;
