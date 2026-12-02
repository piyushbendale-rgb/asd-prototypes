import React from 'react';
import { Field } from '@/models/Field';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import TextHighlighter from '@/components/ui/common/text-highlighter/Index';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { FieldBox } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/styles/AddBoostsSubSortForm.style';

const FieldRow: React.FC<
    {
        field: Field
        index: number;
        style: React.CSSProperties;
        visibleStartIndex: number;
        searchQuery: string;
        onSubmit: (_fieldName: string) => void;
        isBeaconBoostRule: boolean;
    }
> = (
    {
        field,
        index,
        style,
        visibleStartIndex,
        searchQuery,
        onSubmit,
        isBeaconBoostRule,
    }
) => {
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
                <FieldBox onClick={() => onSubmit(field.name)}>
                    <Box>

                        <Typography>
                            <TextHighlighter text={field.displayName} keyword={searchQuery} />
                        </Typography>
                        {
                            !isBeaconBoostRule && (
                                <Typography>
                                    <TextHighlighter text={field.name} keyword={searchQuery} />
                                </Typography>
                            )
                        }
                    </Box>
                    <IconButton icon="Add" />
                </FieldBox>
            </Box>
        );
    };

export default FieldRow;
