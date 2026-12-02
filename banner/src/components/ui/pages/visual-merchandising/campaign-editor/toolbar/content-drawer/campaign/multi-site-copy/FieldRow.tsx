import React from 'react';
import { getWindowItem } from '@/store/windowStore';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import TextHighlighter from '@/components/ui/common/text-highlighter/Index';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { FieldBox } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/multi-site-copy/styles/FieldRow.style';

const FieldRow: React.FC<
    {
        siteId: string
        index: number;
        style: React.CSSProperties;
        visibleStartIndex: number;
        searchQuery: string;
        isDisabled: boolean;
        onSubmit: (_siteId: string) => void;
    }
> = (
    {
        siteId,
        index,
        style,
        visibleStartIndex,
        searchQuery,
        isDisabled,
        onSubmit,
    }
) => {

        const websitesMapBySiteId = getWindowItem('websitesMapBySiteId');
        const adjustedTop =
            typeof style.top === 'string'
                ? parseFloat(style.top)
                : (style.top as number);

        const rowStyle = {
            ...style,
            top: adjustedTop + (index - visibleStartIndex) * 8,
        };

        return (
            <Box style={rowStyle}>
                <FieldBox disabled={isDisabled} onClick={() => onSubmit(siteId)}>
                    <Box>
                        <Typography>
                            <TextHighlighter text={websitesMapBySiteId?.[siteId].name || ''} keyword={searchQuery} />
                        </Typography>
                        <Typography>
                            <TextHighlighter text={websitesMapBySiteId?.[siteId].name || ''} keyword={searchQuery} />
                        </Typography>
                    </Box>
                    <IconButton icon="Add" />
                </FieldBox>
            </Box>
        );
    };

export default FieldRow;
