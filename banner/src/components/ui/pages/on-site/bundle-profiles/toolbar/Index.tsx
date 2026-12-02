import React from 'react';
import { isEmpty } from '@/utils/object';
import MainDrawer from '@/components/ui/common/appshell/MainDrawer';
import { RootState, useAppDispatch, useAppSelector } from '@/store';
import { TabValidationState } from '@/store/bundle-recommendation-editor/slice';
import { setActiveSectionAction } from '@/store/bundle-recommendation-editor/action';
import { toolbarTabs } from '@/components/ui/pages/on-site/bundle-profiles/toolbar/constants';
import { PersonalizationEditorSettingsTypes } from '@/enums/personalization-editor-navigation-types';
import ContentDrawer from '@/components/ui/pages/on-site/bundle-profiles/toolbar/content-drawer/Index';

const Toolbar = () => {
    const appDispatch = useAppDispatch();
    const { activeSection, contentDrawerOpen, allowedFeatures, tabValidationState } = useAppSelector((state: RootState) => state.bundleRecommendationEditorState);

    const prepareAllowedFeatures = () => {
        return toolbarTabs
            .filter((item) => allowedFeatures[item.name])
            .map((item) => ({
                ...item,
                locked: false,
            }));
    };

    return (

        <>
            <MainDrawer
                isLoading={!allowedFeatures || isEmpty(allowedFeatures)}
                items={prepareAllowedFeatures()}
                activeSection={activeSection}
                contentDrawerOpen={contentDrawerOpen}
                onClick={(item: { name: PersonalizationEditorSettingsTypes | null }) =>
                    appDispatch(setActiveSectionAction(item.name))
                }
                getError={(item: { name: string }) =>
                    tabValidationState[item.name.toLowerCase() as keyof TabValidationState] ?? false
                }
            />
            <ContentDrawer />
        </>
    );
};

export default Toolbar;
