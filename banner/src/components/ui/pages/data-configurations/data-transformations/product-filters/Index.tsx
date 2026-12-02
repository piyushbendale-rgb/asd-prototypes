import React from 'react';
import PageContent from '@/components/ui/pages/data-configurations/data-transformations/product-filters/PageContent';

export const ProductFilters = () => {
    return (
        <>
            {/* created a wrapper PageComponent to keep component exportable to any other place if required */}
            <PageContent />
        </>
    );
};

export default ProductFilters;
