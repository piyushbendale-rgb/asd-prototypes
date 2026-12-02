import { useState } from 'react';
import { isEmpty } from '@/utils/object';
import Link from '@/components/ui/common/link/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import UnpinAlertDialog from '@/components/ui/common/action-dialog/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { setParentCampaignEditorFormStateAction } from '@/store/campaign-editor/action';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { setPreviewBannerStateAction, setPreviewCampaignStateAction, unpinAllProductsAction } from '@/store/campaign-editor/enhance-pin-product-action';
import { Container, FlagIcon, PreviewMode, PinMode, PinIconBox, PinIcon } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/menu-bar/styles/CampaignRibbon.style';

const CampaignRibbon: React.FC<
    {
        isPinningEnabled: boolean;
        isPreviewEnabled: boolean;
    }
> = (
    {
        isPinningEnabled,
        isPreviewEnabled
    }
) => {
        const appDispatch = useAppDispatch();
        const website = useSelectedWebsite();
        const { translations } = useTranslation();
        const {
            allowedFeatures,
            activeSearchContext,
            childCampaignEditorFormState,
            currentCampaignIndex,
            experimentLiveState,
            parentCampaignEditorState,
            previewBanner,
            previewCampaign,
            slotSelectionState: { mode }
        } = useAppSelector((state: RootState) => state.campaignEditorState);
        const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
        const [open, setOpen] = useState(false);
        const closeExitDialog = () => setOpen(false);
        const getPreviewLink = () => {
            const { triggers } = parentCampaignEditorState;
            const tags = triggers[activeSearchContext]?.data?.tags ?? [];
            const queries = triggers[activeSearchContext]?.data.queries ?? [];
            const filters = triggers[activeSearchContext]?.data?.filters ?? [];

            let previewLink = `/preview/search-preview?siteId=${website.siteId}`;

            if (queries.length > 0) {
                previewLink += `&q=${encodeURIComponent(queries[0].value)}`;
            }
            if (filters.length > 0) {
                for (const filter of filters) previewLink += `&filter.${filter.field}=${encodeURIComponent(filter.value)}`;
            }
            if (tags.length > 0) {
                previewLink += `&tag=${encodeURIComponent(tags[0].tag)}`;
            }

            return previewLink;
        };

        const handleAction = () => {
            closeExitDialog();
            appDispatch(unpinAllProductsAction());
        };

        return (
            <Container>
                <PreviewMode>
                    <Box>
                        <FlagIcon
                            size='small'
                            disableRipple
                            icon={'FlagOutlined'}
                            isPreview={previewBanner}
                            disabled={mode !== null}
                            onClick={() => appDispatch(setPreviewBannerStateAction(!previewBanner))}
                            tooltip={translations.campaignEditor!.previewBanners}
                        />
                        {
                            isPreviewEnabled
                            && (mode !== null
                                ? <IconButton
                                    size='small'
                                    disableRipple
                                    icon='StorefrontOutlined'
                                    disabled
                                    tooltip={translations.campaignEditor!.previewPage}
                                />
                                : <Link
                                    href={getPreviewLink()}
                                    target='_blank'
                                >
                                    <IconButton
                                        size='small'
                                        disableRipple
                                        icon='StorefrontOutlined'
                                        tooltip={translations.campaignEditor!.previewPage}
                                    />
                                </Link>)
                        }
                        {
                            allowedFeatures[CampaignEditorSettingsTypes.PINS]
                            && <FlagIcon
                                size='small'
                                disableRipple
                                icon={'VisibilityOffOutlined'}
                                isPreview={previewCampaign}
                                disabled={mode !== null}
                                onClick={() => appDispatch(setPreviewCampaignStateAction(!previewCampaign))}
                                tooltip={translations.campaignEditor!.previewCampaign}
                            />
                        }
                    </Box>
                    <Typography>{translations.campaignEditor!.topIconSectionPreviewLabel}</Typography>
                </PreviewMode>
                <PinMode toShow={allowedFeatures[CampaignEditorSettingsTypes.PINS]}>
                    <Box>
                        {
                            allowedFeatures[CampaignEditorSettingsTypes.PINS]
                            && <PinIconBox>
                                <PinIcon
                                    size='small'
                                    disableRipple
                                    icon='AirlineStopsOutlined'
                                    isSelected={parentCampaignEditorState?.pinShift}
                                    disabled={mode !== null}
                                    onClick={() => {
                                        const updatedCampaign = {
                                            ...parentCampaignEditorState,
                                            pinShift: true
                                        };
                                        appDispatch(setParentCampaignEditorFormStateAction('UNPIN_RULES', updatedCampaign, true));
                                    }}
                                    tooltip={translations.campaignEditor!.unpinningBehaviorPinShiftTooltip}
                                />
                                <PinIcon
                                    size='small'
                                    disableRipple
                                    icon='CopyAllOutlined'
                                    isSelected={!parentCampaignEditorState?.pinShift}
                                    disabled={mode !== null}
                                    onClick={() => {
                                        const updatedCampaign = {
                                            ...parentCampaignEditorState,
                                            pinShift: false
                                        };
                                        appDispatch(setParentCampaignEditorFormStateAction('UNPIN_RULES', updatedCampaign, true));
                                    }}
                                    tooltip={translations.campaignEditor!.unpinningBehaviorAutofillTooltip}
                                />
                            </PinIconBox>
                        }
                        {isPinningEnabled
                            && <IconButton
                                size='small'
                                disableRipple
                                icon='CustomPin'
                                onClick={() => setOpen(!isEmpty(currentCampaign.addedProducts))}
                                disabled={mode !== null || isEmpty(currentCampaign.addedProducts)}
                                tooltip={translations.campaignEditor!.unpinProducts
                                    .replace('__pinnedProductCount__', `${Object.keys(currentCampaign.addedProducts).length}`)}
                            />}
                    </Box>
                    {allowedFeatures[CampaignEditorSettingsTypes.PINS] &&
                        <Typography>{translations.campaignEditor!.topIconSectionPinLabel}</Typography>}
                    <UnpinAlertDialog
                        loading={false}
                        openDialog={open}
                        handleClose={closeExitDialog}
                        handleAction={handleAction}
                        title={translations.campaignEditor!.unpinDialogTitle}
                        disagreeText={translations.campaignEditor!.unpinDialogDisagreeText}
                        agreeText={translations.campaignEditor!.unpinDialogAgreeText}
                        confirmationText={translations.campaignEditor!.unpinDialogConfirmationText}
                    />
                </PinMode>
            </Container>
        );
    };

export default CampaignRibbon;
