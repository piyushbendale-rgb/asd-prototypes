import React from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { FeatureButtonSection, SkeletonButton, SkeletonContainer, Skeletonlabel, SkeletonSectionlabel, Skeletonfeature, FeatureSection, FeatureStack } from '@/components/ui/pages/search-optimizations/advanced-settings/styles/AdvancedSettingsSkeleton.style';

const AdvancedSettingsSkeleton: React.FC<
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
        if (loading) {
            return (
                <SkeletonContainer>
                    <FeatureButtonSection>
                        <Box><SkeletonSectionlabel variant='rectangular' /></Box>
                    </FeatureButtonSection>
                    <FeatureSection>
                        <Box sx={{ width: '48%' }}>
                            <Skeletonlabel />
                            <SkeletonButton variant='rectangular' />
                        </Box>
                        <Box sx={{ width: '48%' }}>
                            <Skeletonlabel />
                            <SkeletonButton variant='rectangular' />
                        </Box>
                    </FeatureSection>
                    <Box sx={{ width: '100%' }}><SkeletonSectionlabel variant='rectangular' /></Box>
                    <FeatureSection>
                        <Box sx={{ width: '48%' }}>
                            <Skeletonlabel />
                            <SkeletonButton variant='rectangular' />
                        </Box>
                        <Box sx={{ width: '48%' }}>
                            <Skeletonlabel />
                            <SkeletonButton variant='rectangular' />
                        </Box>
                    </FeatureSection>
                    <FeatureSection>
                        <Skeletonfeature width='300px' />
                    </FeatureSection>
                    <FeatureSection>
                        <Box sx={{ width: '48%' }}>
                            <Skeletonlabel />
                            <SkeletonButton variant='rectangular' />
                        </Box>
                    </FeatureSection>
                    <FeatureStack>
                        <Skeletonfeature />
                        <Skeletonfeature />
                        <Skeletonfeature />
                        <Skeletonfeature />
                        <Skeletonfeature />
                        <Skeletonfeature />
                    </FeatureStack>
                </SkeletonContainer>
            );
        }
        return children;
    };

export default AdvancedSettingsSkeleton;
