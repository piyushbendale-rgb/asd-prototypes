import AceEditor from 'react-ace';
import { useEffect, useRef } from 'react';
import 'ace-builds/src-noconflict/mode-json';
import 'ace-builds/src-noconflict/worker-json';
import 'ace-builds/src-noconflict/theme-xcode';
import ace from 'ace-builds/src-noconflict/ace';
import 'ace-builds/src-noconflict/ext-language_tools';
import { Box } from '@/components/ui/common/json-editor/styles/Index.style';

const Search = ace.require('ace/search').Search;

ace.config.set('basePath', '/js/ace');
ace.config.set('modePath', '/js/ace');
ace.config.set('themePath', '/js/ace');
ace.config.set('workerPath', '/js/ace');

const JsonEditor: React.FC<
    {
        searchTerm?: string,
        jsonString: string,
        readonly?: boolean,
        handleChange?: (_newValue: string) => void;
    }
> = (
    {
        searchTerm,
        jsonString,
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
                    mode='json'
                    theme='xcode'
                    name='jsonEditor'
                    value={jsonString}
                    readOnly={readonly}
                    onChange={handleChange}
                    editorProps={{ $blockScrolling: true }}
                    setOptions={{ useWorker: true }}
                />
            </Box>
        );
    };

export default JsonEditor;
