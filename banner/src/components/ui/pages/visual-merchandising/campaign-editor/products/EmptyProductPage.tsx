import React from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Box, Container } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/styles/EmptyProductPage.style';

const EmptyProductPage: React.FC<
    {
        title: string;
        subtitle: string;
        icon: string;
    }
> = (
    {
        title,
        subtitle,
        icon
    }
) => {
        const IconComponent = Icons[icon];
        return (
            <Container data-automationtestid='emptylistbox'>
                {IconComponent && <IconComponent />}
                <Box>
                    <Typography>{title}</Typography>
                    <Typography>{subtitle}</Typography>
                </Box>
            </Container>
        );
    };

export default EmptyProductPage;
