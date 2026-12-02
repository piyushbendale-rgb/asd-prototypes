import React from 'react';
import Box from '@/components/ui/common/elements/layout/Box';

const ReplaceStringKeyword: React.FC<
    {
        inputText: string,
        searchText: string,
        children: React.ReactNode,
    }
> = (
    {
        inputText,
        searchText,
        children,
    }
) => {
        const parts = inputText.split(new RegExp(`(${searchText})`, 'gi'));
        return <Box component="span" data-automationtestid='replace-string-keyword'>
            {parts.map((part: string) =>
                part === searchText ? children : part
            )}
        </Box>;
    };

export default ReplaceStringKeyword;
