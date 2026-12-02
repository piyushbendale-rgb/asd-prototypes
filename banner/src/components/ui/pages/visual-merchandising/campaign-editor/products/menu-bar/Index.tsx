import dayjs from 'dayjs';
import Link from '@/components/ui/common/link/Index';
import { CampaignStatus } from '@/enums/campaign-status';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import SearchConfigurationName from '@/enums/search-configuration-name';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation, useSearchConfigurations } from '@/store';
import CampaignRibbon from '@/components/ui/pages/visual-merchandising/campaign-editor/products/menu-bar/CampaignRibbon';
import ExperimentNote from '@/components/ui/pages/visual-merchandising/campaign-editor/products/menu-bar/ExperimentNote';
import ExperimentRibbon from '@/components/ui/pages/visual-merchandising/campaign-editor/products/menu-bar/ExperimentRibbon';
import ChooseWinnerForm from '@/components/ui/pages/visual-merchandising/campaign-editor/products/menu-bar/ChooseWinnerForm';
import { setCampaignChooseWinnerDialogAction, setSelectedWinnerScreenAction } from '@/store/campaign-editor/experiment-action';
import { Dialog } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/menu-bar/styles/ChooseWinnerForm.style';
import { SlotCreateInfoBanner } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/menu-bar/SlotCreateInfoBanner';
import { TopContainer, WarningNote, HybridAlertBox } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/menu-bar/styles/Index.style';

const Menubar: React.FC<
    {
        isPinningEnabled: boolean;
    }
> = (
    {
        isPinningEnabled,
    }
) => {
        const now = dayjs.utc();
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { searchConfigurations } = useSearchConfigurations();
        const searchProductList = useSyncExternalWindowStore('campaign-searchProductList');
        const {
            isRedirects,
            campaignStatus,
            currentExperiment,
            experimentLiveState,
            chooseWinnerDialogState,
            parentCampaignEditorState,
            missingData,
            slotSelectionState: { mode }
        } = useAppSelector((state: RootState) => state.campaignEditorState);

        return (
            <Box sx={{ zIndex: 100 }}>
                {
                    (missingData?.pinProducts?.length > 0 || missingData?.removedProducts > 0) &&
                    <WarningNote>
                        <Typography>
                            {
                                missingData?.pinProducts?.length > 0 && missingData?.removedProducts > 0 ?
                                    translations.campaignEditor!.missingDataAlertBannerText
                                        ?.replace('__pinProductsLength__', `${missingData.pinProducts.length}`)
                                        ?.replace('__pinProducts__', missingData.pinProducts.join(', '))
                                        ?.replace('__removedProducts__', `${missingData.removedProducts}`)
                                    : missingData?.pinProducts?.length > 0 ?
                                        translations.campaignEditor!.missingPinProductsAlertBannerText
                                            ?.replace('__pinProductsLength__', `${missingData.pinProducts.length}`)
                                            ?.replace('__pinProducts__', missingData.pinProducts.join(', '))
                                        : translations.campaignEditor!.missingRemovedProductsAlertBannerText
                                            ?.replace('__removedProducts__', `${missingData.removedProducts}`)
                            }
                        </Typography>
                    </WarningNote>
                }
                {experimentLiveState !== 'EMPTY' && <ExperimentNote />}
                {
                    isRedirects
                    && <WarningNote>
                        <Typography>
                            <ReplaceStringKeyword
                                inputText={translations.campaignEditor!.redirectsWarningNote}
                                searchText="__link__"
                            >
                                <Link
                                    href={'/search-optimizations/redirects'}
                                    target="_blank"
                                >
                                    {translations.campaignEditor!.redirectsWarningLinkNote}
                                </Link>
                            </ReplaceStringKeyword>
                        </Typography>
                    </WarningNote>
                }
                {(mode === 'create' || mode === 'edit') && <SlotCreateInfoBanner />}
                <TopContainer>
                    <Box><ExperimentRibbon /></Box>
                    <CampaignRibbon
                        isPinningEnabled={isPinningEnabled}
                        isPreviewEnabled={
                            ![
                                CampaignTriggerType.GLOBAL,
                                CampaignTriggerType.LOCATION
                            ].includes(parentCampaignEditorState.triggerType as CampaignTriggerType)
                            && campaignStatus !== CampaignStatus.DRAFT
                            && experimentLiveState !== 'DRAFT'
                            && (!currentExperiment || !dayjs.utc(currentExperiment.startAt).isAfter(now)) //Never show preview link for future campaigns
                            && !dayjs.utc(parentCampaignEditorState.startAt).isAfter(now) //Never show preview link for future campaigns
                            && !dayjs.utc(parentCampaignEditorState.endAt).isBefore(now) //Never show preview link for past campaigns
                        }
                    />
                    <Dialog
                        open={chooseWinnerDialogState.openDialog}
                        title={translations.campaignEditor!.chooseWinnerDialogTitle}
                        onClose={() => {
                            appDispatch(setCampaignChooseWinnerDialogAction({ type: 'CLOSE_DIALOG' }));
                            appDispatch(setSelectedWinnerScreenAction(false));
                        }}
                    >
                        <ChooseWinnerForm />
                    </Dialog>
                </TopContainer>
                {searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_ENABLED]?.value === '1'
                    && searchProductList?.hybridSearchSignals
                    && <HybridAlertBox>
                        <Icons.SparkleSecondaryMain fontSize='small' />
                        <Typography>
                            {translations.searchPreview!.hybridSearchText
                                .replace('__query__', searchProductList.hybridSearchSignals.join(', '))}
                        </Typography>
                    </HybridAlertBox>
                }
            </Box>
        );
    };

export default Menubar;
