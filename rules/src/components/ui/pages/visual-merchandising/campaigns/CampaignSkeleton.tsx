import React from 'react';
import SkeletonList from '@/components/ui/common/loader/page-skeleton/SkeletonList';
import { SkeletonButton, SkeletonContainer, SkeletonButtonBox, SkeletonSearch, SkeletonTabAndButtonContainer, SkeletonTabAndButton } from '@/components/ui/pages/visual-merchandising/campaigns/styles/CampaignSkeleton.style';

const CampaignSkeleton: React.FC<
    {
        loading: boolean,
        children: React.ReactNode
    }
> = (
    {
        loading,
        children
    }
) => {
        if (!loading) return <>{children}</>;
        return (
            <SkeletonContainer>
                <SkeletonButtonBox justifyContent='flex-end'>
                    <SkeletonButton variant='rectangular' width='100%' height='250px' />
                </SkeletonButtonBox>
                <SkeletonButtonBox justifyContent='flex-start'>
                    <SkeletonButton variant='rectangular' width='155px' />
                    <SkeletonButton variant='rectangular' width='155px' />
                    <SkeletonButton variant='rectangular' width='155px' />
                </SkeletonButtonBox>
                <SkeletonTabAndButtonContainer>
                    <SkeletonTabAndButton>
                        <SkeletonButton variant='rectangular' width='118px' height='23px' />
                        <SkeletonButton variant='rectangular' width='350px' height='17px' />
                    </SkeletonTabAndButton >
                    <SkeletonButtonBox justifyContent='flex-end'>
                        <SkeletonButton variant='rectangular' width='76px' />
                        <SkeletonButton variant='rectangular' width='86px' />
                        <SkeletonButton variant='rectangular' width='165px' />
                    </SkeletonButtonBox>
                </SkeletonTabAndButtonContainer>
                <SkeletonButtonBox justifyContent='flex-start'>
                    <SkeletonSearch variant='rectangular' width='517px' height='40px' />
                </SkeletonButtonBox>
                <SkeletonList />
            </SkeletonContainer>
        );
    };

export default CampaignSkeleton;
