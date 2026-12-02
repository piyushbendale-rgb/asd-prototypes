import React from 'react';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Box } from '@/components/ui/common/form-description-block/styles/Index.style';

const FormDescriptionBlock: React.FC<
    {
        title?: string
        subTitle?: string
        exampleText?: string
        content?: string
    }
> = (
    {
        title,
        subTitle,
        exampleText,
        content
    }
) => {
        return (
            <Box>
                <Typography> {title} </Typography>
                <Typography> {subTitle} </Typography>
                <Typography>
                    {<>
                        <span>{exampleText}</span>
                        {content}
                    </>}
                </Typography>
            </Box>
        );
    };

export default FormDescriptionBlock;
