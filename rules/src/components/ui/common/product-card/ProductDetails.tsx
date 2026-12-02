import * as React from 'react';
import { ProductItem } from '@/components/ui/common/product-card/styles/Index.style';

export const ProductDetails: React.FC<
    {
        productItems: { label: string, value: string, children?: React.ReactNode }[];
    }
> = (
    {
        productItems
    }
) => {

        return (
            <>
                {React.Children.toArray(productItems.map(({ label, value, children }, index) => (
                    <ProductItem key={label} gutterBottom={index < productItems.length - 1}>
                        {children ? children : `${label}: ${value}`}
                    </ProductItem>
                )))}
            </>
        );
    };
