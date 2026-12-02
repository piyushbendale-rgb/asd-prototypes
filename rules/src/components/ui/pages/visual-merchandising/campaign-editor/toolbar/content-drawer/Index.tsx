import React from 'react';
import { isEmpty } from '@/utils/object';
import { RootState, useAppDispatch, useAppSelector } from '@/store';
import { setActiveSectionAction } from '@/store/campaign-editor/action';
import NestedDrawer from '@/components/ui/common/appshell/NestedDrawer';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import Pins from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/pins/Index';
import Slots from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/Index';
import Boosts from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/Index';
import Banners from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/Index';
import Context from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/Index';
import Filters from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/filters/Index';
import Campaign from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/Index';
import Products from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/products/Index';
import Experiments from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/Index';
import { IconButton } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/styles/Index.style';
import Personalization from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/personalization/Index';
import SkeletonContentDrawer from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/SkeletonContentDrawer';

const CAMPAIGN_EDITOR_SECONDARY_DRAWER_WIDTH = 384;

const ContentDrawer: React.FC<{}> = () => {
    const { activeSection, contentDrawerOpen, allowedFeatures } = useAppSelector((state: RootState) => state.campaignEditorState);
    const appDispatch = useAppDispatch();
    const toggleDrawer = () => appDispatch(setActiveSectionAction(null));

    return (
        <NestedDrawer drawerWidth={CAMPAIGN_EDITOR_SECONDARY_DRAWER_WIDTH} contentDrawerOpen={contentDrawerOpen}>
            <SkeletonContentDrawer loading={!allowedFeatures || isEmpty(allowedFeatures)}>
                <>
                    <IconButton disableRipple onClick={toggleDrawer} icon={'FirstPage'} />
                    {allowedFeatures[CampaignEditorSettingsTypes.CAMPAIGN] && activeSection === CampaignEditorSettingsTypes.CAMPAIGN && <Campaign />}
                    {allowedFeatures[CampaignEditorSettingsTypes.CONTEXT] && activeSection === CampaignEditorSettingsTypes.CONTEXT && <Context />}
                    {allowedFeatures[CampaignEditorSettingsTypes.EXPERIMENTS] && activeSection === CampaignEditorSettingsTypes.EXPERIMENTS && <Experiments />}
                    {allowedFeatures[CampaignEditorSettingsTypes.PERSONALIZATION] && activeSection === CampaignEditorSettingsTypes.PERSONALIZATION && <Personalization />}
                    {allowedFeatures[CampaignEditorSettingsTypes.PRODUCTS] && activeSection === CampaignEditorSettingsTypes.PRODUCTS && <Products />}
                    {allowedFeatures[CampaignEditorSettingsTypes.BOOSTS] && activeSection === CampaignEditorSettingsTypes.BOOSTS && <Boosts />}
                    {allowedFeatures[CampaignEditorSettingsTypes.FILTERS] && activeSection === CampaignEditorSettingsTypes.FILTERS && <Filters />}
                    {allowedFeatures[CampaignEditorSettingsTypes.BANNERS] && activeSection === CampaignEditorSettingsTypes.BANNERS && <Banners />}
                    {allowedFeatures[CampaignEditorSettingsTypes.PINS] && activeSection === CampaignEditorSettingsTypes.PINS && <Pins />}
                    {allowedFeatures[CampaignEditorSettingsTypes.SLOTS] && activeSection === CampaignEditorSettingsTypes.SLOTS && <Slots />}
                </>
            </SkeletonContentDrawer>
        </NestedDrawer>
    );
};

export default ContentDrawer;
