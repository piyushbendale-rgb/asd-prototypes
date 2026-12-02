import React from 'react';
import { isEmpty } from '@/utils/object';
import { RootState, useAppDispatch, useAppSelector } from '@/store';
import NestedDrawer from '@/components/ui/common/appshell/NestedDrawer';
import { setActiveSectionAction } from '@/store/site-recommendation-editor/action';
import { PersonalizationEditorSettingsTypes } from '@/enums/personalization-editor-navigation-types';
import Pins from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/pins/Index';
import Sorts from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/sorts/Index';
import Boosts from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/boosts/Index';
import Banners from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/banner/Index';
import Details from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/details/Index';
import Filters from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/filters/Index';
import Presets from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/presets/Index';
import Precision from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/precision/Index';
import { IconButton } from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/styles/Index.style';
import SkeletonContentDrawer from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/SkeletonContentDrawer';

const PERSONALIZATION_EDITOR_SECONDARY_DRAWER_WIDTH = 435;

const ContentDrawer: React.FC<{}> = () => {
    const { activeSection, contentDrawerOpen, allowedFeatures } = useAppSelector((state: RootState) => state.siteRecommendationEditorState);
    const appDispatch = useAppDispatch();
    const toggleDrawer = () => appDispatch(setActiveSectionAction(null));

    return (
        <NestedDrawer drawerWidth={PERSONALIZATION_EDITOR_SECONDARY_DRAWER_WIDTH} contentDrawerOpen={contentDrawerOpen}>
            <SkeletonContentDrawer loading={!allowedFeatures || isEmpty(allowedFeatures)}>
                <>
                    <IconButton disableRipple onClick={toggleDrawer} icon={'FirstPage'} />
                    {
                        allowedFeatures[PersonalizationEditorSettingsTypes.DETAILS]
                        && activeSection === PersonalizationEditorSettingsTypes.DETAILS
                        && <Details />
                    }
                    {
                        allowedFeatures[PersonalizationEditorSettingsTypes.PRECISION]
                        && activeSection === PersonalizationEditorSettingsTypes.PRECISION
                        && <Precision />
                    }
                    {
                        allowedFeatures[PersonalizationEditorSettingsTypes.BOOSTS]
                        && activeSection === PersonalizationEditorSettingsTypes.BOOSTS
                        && <Boosts />
                    }
                    {
                        allowedFeatures[PersonalizationEditorSettingsTypes.SORTS]
                        && activeSection === PersonalizationEditorSettingsTypes.SORTS
                        && <Sorts />
                    }
                    {
                        allowedFeatures[PersonalizationEditorSettingsTypes.FILTERS]
                        && activeSection === PersonalizationEditorSettingsTypes.FILTERS
                        && <Filters />
                    }
                    {
                        allowedFeatures[PersonalizationEditorSettingsTypes.PRESETS]
                        && activeSection === PersonalizationEditorSettingsTypes.PRESETS
                        && <Presets />
                    }
                    {
                        allowedFeatures[PersonalizationEditorSettingsTypes.PINS]
                        && activeSection === PersonalizationEditorSettingsTypes.PINS
                        && <Pins />
                    }
                    {
                        allowedFeatures[PersonalizationEditorSettingsTypes.BANNERS]
                        && activeSection === PersonalizationEditorSettingsTypes.BANNERS && <Banners />
                    }
                </>
            </SkeletonContentDrawer>
        </NestedDrawer>
    );
};

export default ContentDrawer;
