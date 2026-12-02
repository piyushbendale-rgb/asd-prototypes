import React, { useMemo } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { SkeletonContainer, SkeletonListItems, SkeletonListItemsContainer } from '@/components/ui/pages/website-settings/manage-features/styles/ManageFeaturesSkeleton.style';

const skeletonCount = 21;

const ManageFeaturesSkeleton: React.FC<
    {
        loading: boolean;
        children: React.ReactNode;
    }
> = (
    {
        loading,
        children
    }
) => {
        const skeletons = useMemo(() => Array.from({ length: skeletonCount }, (_, index) => index), []);

        if (loading) {
            return (
                <SkeletonContainer>
                    {skeletons.map((i) => (
                        <SkeletonListItemsContainer key={i}>
                            <Box>
                                <SkeletonListItems width='442px' />
                                <SkeletonListItems width='355px' />
                            </Box>
                            <SkeletonListItems width='133px' />
                        </SkeletonListItemsContainer>
                    ))}
                </SkeletonContainer>
            );
        }
        return children;
    };

export default ManageFeaturesSkeleton;
