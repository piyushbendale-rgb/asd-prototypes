import { delay } from 'lodash';
import React, { useState } from 'react';
import { CircularProgress } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { setMultiSiteCopyFormAction } from '@/store/campaign-editor/action';
import ResetDialogError from '@/components/ui/common/reset-dialog-error/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { initiateCopyCampaignJobAction, getPreviewCopyCampaignDetailsAction } from '@/store/campaign-editor/copy-campaign-action';
import SelectWebsite from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/multi-site-copy/SelectWebsite';
import CopySelections from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/multi-site-copy/CopySelections';
import CopyActionSummary from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/multi-site-copy/CopyActionSummary';
import { Tabs, Tab } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/multi-site-copy/styles/Index.style';

type FormData = {
    activeTabIndex: number,
    campaignId: number,
    actions: string[],
    siteIds: string[],
    targetSiteCampaigns: Array<{
        siteId: string;
        campaignId: number | null;
        overwrite: boolean
    }>
};

const MultiSiteCopyWebsiteForm = () => {

    const appDispatch = useAppDispatch();
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { parentCampaignEditorState, multiSiteCopyFormState } = useAppSelector((state: RootState) => state.campaignEditorState);
    const { translations } = useTranslation();
    const initialValues: FormData = {
        activeTabIndex: 0,
        campaignId: parentCampaignEditorState.id ?? 0,
        actions: [],
        siteIds: [],
        targetSiteCampaigns: []
    };

    const handleCloseForm = () => {
        delay(() => {
            appDispatch(setMultiSiteCopyFormAction({ type: 'CLOSE_COPY_FORM' }));
        }, 500);
    };

    const handleSubmit = async ({ campaignId, actions, targetSiteCampaigns }: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            await appDispatch(initiateCopyCampaignJobAction({ campaignId, actions, targetSiteCampaigns }));
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <DialogForm
            initialValues={initialValues}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                appDispatch(setMultiSiteCopyFormAction({
                    type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED',
                }));
            }}
            DiscardConfirmationOpenDialog={multiSiteCopyFormState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setMultiSiteCopyFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.campaignEditor!.copyCampaignDiscardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.campaignEditor!.copyCampaignDiscardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.campaignEditor!.copyCampaignDiscardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.campaignEditor!.copyCampaignDiscardChangesDialogDisagreeButtonText}
        >
            {({ values, setFieldValue }) => {

                const handleNextButtonAction = async () => {
                    try {
                        const { siteIds, actions, campaignId } = values;
                        setIsSaving(true);
                        setDialogErrors([]);

                        if (values.activeTabIndex === 1) {
                            await appDispatch(getPreviewCopyCampaignDetailsAction({ siteIds, actions, campaignId }));
                        }

                        setFieldValue('activeTabIndex', values.activeTabIndex + 1);
                    } catch (error) {
                        const { errorStringSet } = error as ProcessedError;
                        setDialogErrors(errorStringSet);
                    } finally {
                        setIsSaving(false);
                    }
                };

                return (
                    <>
                        <Box data-dialog='body'>
                            {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                            <Box sx={{ m: '0 32px' }}>
                                <Tabs
                                    value={values.activeTabIndex}
                                    aria-label='copy campaign tabs'
                                    variant='fullWidth'
                                    sx={{ pointerEvents: 'none' }}
                                >
                                    <Tab
                                        data-automationtestid='tab-menu-1'
                                        label={translations.campaignEditor!.copyCampaignSelectWebsiteLabel}
                                    />
                                    <Tab
                                        data-automationtestid='tab-menu-2'
                                        disabled={values.siteIds.length === 0}
                                        label={translations.campaignEditor!.copyCampaignSelectionsLabel}
                                    />
                                    <Tab
                                        data-automationtestid='tab-menu-3'
                                        disabled={values.siteIds.length === 0}
                                        label={translations.campaignEditor!.copyCampaignSummaryLabel}
                                    />
                                </Tabs>
                            </Box>

                            <TabPanel value={values.activeTabIndex} index={0}>
                                <SelectWebsite
                                    setFieldValue={setFieldValue}
                                    values={values}
                                />
                            </TabPanel>
                            <TabPanel value={values.activeTabIndex} index={1}>
                                <CopySelections
                                    setFieldValue={setFieldValue}
                                    values={values}
                                />
                            </TabPanel>
                            <TabPanel value={values.activeTabIndex} index={2}>
                                <CopyActionSummary
                                    setFieldValue={setFieldValue}
                                />
                            </TabPanel>
                            <ResetDialogError setDialogErrors={setDialogErrors} />
                        </Box>

                        <Box data-dialog='action'>
                            {values.activeTabIndex === 0 &&
                                <Button
                                    type='button'
                                    variant='outlined'
                                    onClick={() => {
                                        appDispatch(setMultiSiteCopyFormAction({
                                            type: multiSiteCopyFormState.edited
                                                ? 'OPEN_DISCARD_DIALOG'
                                                : 'CLOSE_COPY_FORM'
                                        }));
                                    }}
                                >
                                    {translations.campaignEditor!.copyCampaignDiscardButtonLabel}
                                </Button>
                            }

                            {values.activeTabIndex > 0 &&
                                <Button
                                    variant='outlined'
                                    data-automationtestid='form-backbutton'
                                    onClick={() => setFieldValue('activeTabIndex', values.activeTabIndex - 1)}
                                >
                                    {translations.campaignEditor!.copyCampaignBackButtonLabel}
                                </Button>
                            }

                            {values.activeTabIndex < 2 &&
                                <Button
                                    variant='contained'
                                    data-automationtestid='form-nextbutton'
                                    disabled={values.activeTabIndex === 0 && values.siteIds.length === 0}
                                    onClick={handleNextButtonAction}
                                    startIcon={
                                        isSaving && (
                                            <CircularProgress
                                                sx={{ color: '#ffffff' }}
                                                size={20}
                                            />
                                        )
                                    }
                                >
                                    {translations.campaignEditor!.copyCampaignNextButtonLabel}
                                </Button>
                            }

                            {values.activeTabIndex === 2 &&
                                <SubmitButton
                                    isSaving={isSaving}
                                    data-automationtestid='form-savebutton'
                                    disabled={values.targetSiteCampaigns.length === 0}
                                >
                                    <Box>
                                        {translations.campaignEditor!.copyCampaignSubmitButtonLabel}
                                    </Box>
                                </SubmitButton>
                            }
                        </Box>
                    </>
                );
            }}
        </DialogForm>
    );
};

export default MultiSiteCopyWebsiteForm;
