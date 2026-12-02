import React from 'react';
import { FilterSkeletonList, FilterListContainer } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/filters/styles/FilterSkeleton.style';

const FilterSkeleton = (
    {
        loading,
        children
    }:
        {
            loading: boolean,
            children: React.ReactNode
        }
) => {
    if (!loading) return <>{children}</>;
    return (
        <FilterListContainer>
            {
                Array(9).fill(0).map((_, index) => (
                    <FilterSkeletonList
                        key={index}
                        variant="rectangular"
                    />
                ))
            }
        </FilterListContainer>
    );
};

export default FilterSkeleton;
