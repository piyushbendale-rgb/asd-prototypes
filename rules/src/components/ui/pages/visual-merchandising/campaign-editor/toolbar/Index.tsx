import { isEmpty } from '@/utils/object';
import MainDrawer from '@/components/ui/common/appshell/MainDrawer';
import { RootState, useAppDispatch, useAppSelector } from '@/store';
import { setActiveSectionAction } from '@/store/campaign-editor/action';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import ContentDrawer from '@//components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/Index';
import { CampaignEditorSettings } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/constants';

const Toolbar = () => {
    const appDispatch = useAppDispatch();
    const { tabValidationState, activeSection, contentDrawerOpen, allowedFeatures, uiLockState, previewCampaign, slotSelectionState, experimentLiveState, currentCampaignIndex } = useAppSelector((state: RootState) => state.campaignEditorState);

    const activeTabValidation = experimentLiveState !== 'EMPTY'
        ? tabValidationState.childCampaigns[currentCampaignIndex]
        : tabValidationState.parentCampaign;

    const prepareAllowedFeatures = () => {
        return CampaignEditorSettings
            .filter((item) => allowedFeatures[item.name])
            .map((item) => ({
                ...item,
                locked: (item.name === CampaignEditorSettingsTypes.EXPERIMENTS && !previewCampaign && !slotSelectionState.mode)
                    ? false
                    : uiLockState[item.name]
                    ?? false,
            }));
    };

    return (

        <>
            <MainDrawer
                isLoading={!allowedFeatures || isEmpty(allowedFeatures)}
                items={prepareAllowedFeatures()}
                activeSection={activeSection}
                contentDrawerOpen={contentDrawerOpen}
                onClick={(item: { name: CampaignEditorSettingsTypes | null }) =>
                    appDispatch(setActiveSectionAction(item.name))
                }
                getError={(item: { name: string }) =>
                    (activeTabValidation as Record<string, boolean>)?.[item.name.toLowerCase()] ?? false
                }
            />
            <ContentDrawer />
        </>
    );
};

export default Toolbar;
