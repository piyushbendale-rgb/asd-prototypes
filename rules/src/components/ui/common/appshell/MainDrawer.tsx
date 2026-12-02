import React from 'react';
import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import MainDrawerSkeleton from '@/components/ui/common/appshell/MainDrawerSkeleton';
import { Section, SectionContainer, SectionDrawer } from '@/components/ui/common/appshell/styles/MainDrawer.style';

const MainDrawer: React.FC<
    {
        items: { name: string; icon: string; displayName?: string, locked?: boolean }[];
        drawerWidth?: number;
        activeSection?: string | null;
        contentDrawerOpen?: boolean;
        onClick?: (_item: any) => void;
        getError?: (_item: { name: string; icon: string }) => boolean;
        isLoading?: boolean
    }> = (
        {
            items,
            drawerWidth = 73.11,
            activeSection,
            contentDrawerOpen,
            onClick,
            getError,
            isLoading
        }
    ) => {
        const { translations } = useTranslation();
        return (
            <>
                <SectionDrawer variant="permanent" anchor="left" drawerWidth={drawerWidth}>
                    <MainDrawerSkeleton loading={isLoading ?? false}>
                        <SectionContainer>
                            {items.map((item) => {
                                const IconComponent = Icons[item.icon];
                                const hasError = getError ? getError(item) : false;
                                const isActive = activeSection === item.name;
                                const isLocked = item?.locked ?? false;

                                return (
                                    <Section
                                        key={item.name}
                                        isActive={isActive}
                                        isDrawerOpen={contentDrawerOpen}
                                        isError={hasError}
                                        isLocked={isLocked}
                                        onClick={() => !isActive && onClick?.(item)}
                                    >
                                        <Tooltip title={item.displayName ?? translations.campaignEditor![`contentDrawerHeaderName-${item.name}`]} placement='right'>
                                            <span>
                                                <IconComponent />
                                                {hasError && <Icons.Error />}
                                            </span>
                                        </Tooltip>
                                    </Section>
                                );
                            })}
                        </SectionContainer>
                    </MainDrawerSkeleton>
                </SectionDrawer>
            </>
        );
    };

export default MainDrawer;
