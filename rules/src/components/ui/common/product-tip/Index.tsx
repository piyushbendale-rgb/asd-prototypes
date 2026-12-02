import React from 'react';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container } from '@/components/ui/common/product-tip/styles/Index.style';

const ProductTip: React.FC<
    {
        label: string;
        text: string;
    }
> = (
    {
        label,
        text
    }
) => {
        if (!text) return null;

        return (
            <Container>
                <Typography variant='h6' color='white'>
                    <span>{label}:</span>
                    <span>{text}</span>
                </Typography>
            </Container>
        );
    };

export default ProductTip;
