import * as Yup from 'yup';
import { AnySchema } from 'yup';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { isEmpty } from '@/utils/object';
import Icons from '@/components/ui/common/elements/Icons';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import FeaturePermissionName from '@/enums/feature-permission-name';
import { CampaignTabValidation } from '@/store/campaign-editor/slice';
import { CampaignPublishStatus } from '@/enums/campaigns-publish-status';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { RootState, useAppDispatch, useAppSelector, useFeaturePermissions, useTranslation } from '@/store';
import { Button } from '@/components/ui/pages/visual-merchandising/campaign-editor/styles/SaveCampaignButton.style';
import { setExperimentChangeStateAction, setCampaignChooseWinnerDialogAction } from '@/store/campaign-editor/experiment-action';
import { validationSchema as pinsValidationSchema } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/pins/validation-schema';
import { validationSchema as slotValidationSchema } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/validation-schema';
import { validationSchema as boostsValidationSchema } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/validation-schema';
import { validationSchema as campaignValidationSchema } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/validation-schema';
import { validationSchema as experimentsValidationSchema } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/validation-schema';
import { getPublishStatusAction, saveCampaignAction, setActiveSectionAction, setCampaignStatusAction, setCurrentCampaignIndexAction, setEditorRedirectBlockedAction, setBulkTabValidationStateAction, setValidateAllFieldsStateAction } from '@/store/campaign-editor/action';

const SaveCampaignButton: React.FC<{}> = () => {
    const {
        parentCampaignEditorState,
        experimentLiveState,
        experimentOperationState,
        selectedWinnerScreen,
        currentExperiment,
        allowedFeatures,
        campaignConflicts,
        isRestrictedFeature,
        activeSection,
        childCampaignEditorFormState,
        slotSelectionState: { mode }
    } = useAppSelector((state: RootState) => state.campaignEditorState);
    const { firstGlobalCampaign } = useAppSelector((state: RootState) => state.campaignsState);
    const campaignsMap = useSyncExternalWindowStore('campaignsMap');
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const { featurePermissions } = useFeaturePermissions();
    const router = useRouter();
    const [onEditorShell, setOnEditorShell] = useState(false);

    const validateAgainstSchemas = async (
        data: object,
        validationSchemas: Record<string, AnySchema>
    ): Promise<Partial<Record<CampaignEditorSettingsTypes, Record<string, string>>>> => {
        const allErrors: Partial<Record<CampaignEditorSettingsTypes, Record<string, string>>> = {};

        for (const [key, schema] of Object.entries(validationSchemas)) {
            try {
                await schema.validate(data, { abortEarly: false });
            } catch (err) {
                if (err instanceof Yup.ValidationError) {
                    allErrors[key as CampaignEditorSettingsTypes] = err.inner.reduce(
                        (acc, curr) => {
                            if (curr.path) {
                                acc[curr.path] = curr.message;
                            }
                            return acc;
                        },
                        {} as Record<string, string>
                    );
                } else {
                    throw err;
                }
            }
        }

        return allErrors;
    };

    const handleSubmit = async () => {
        try {
            if (campaignConflicts.conflict) return;
            if (currentExperiment?.id && selectedWinnerScreen) {
                appDispatch(setExperimentChangeStateAction('TERMINATE'));
                appDispatch(setCampaignChooseWinnerDialogAction({ type: 'CLOSE_DIALOG' }));
                // When an experiment is terminated, we remove the section. To avoid showing an empty tab, we shift to another one.
                if (
                    !featurePermissions[FeaturePermissionName.MERCHANDISING_AB_TESTING]
                    && activeSection === CampaignEditorSettingsTypes.EXPERIMENTS
                ) {
                    appDispatch(setActiveSectionAction(CampaignEditorSettingsTypes.CAMPAIGN));
                }
            }

            // Validation logic for all campaigns (parent and child) before saving
            const campaignsToValidate = [
                {
                    ...parentCampaignEditorState,
                    ...currentExperiment,
                },
                ...childCampaignEditorFormState,
            ];

            const validationResults = await Promise.all(
                campaignsToValidate.map(campaign => {
                    const validationSchemas: Partial<Record<CampaignEditorSettingsTypes, AnySchema>> = {
                        ...(experimentLiveState === 'EMPTY' || campaign.abExperimentFlag === 'original') && {
                            [CampaignEditorSettingsTypes.CAMPAIGN]: campaignValidationSchema(translations),
                        },
                        [CampaignEditorSettingsTypes.BOOSTS]: boostsValidationSchema(
                            translations,
                            (campaignsMap?.[firstGlobalCampaign ?? 0]?.boosts?.length ?? 0) > 0
                            && parentCampaignEditorState.triggerType !== CampaignTriggerType.GLOBAL
                        ),
                        [CampaignEditorSettingsTypes.PINS]: pinsValidationSchema(translations),
                        ...experimentLiveState !== 'EMPTY' && campaign.abExperimentFlag === 'original' && {
                            [CampaignEditorSettingsTypes.EXPERIMENTS]: experimentsValidationSchema(
                                translations,
                                parentCampaignEditorState.startAt,
                                parentCampaignEditorState.endAt
                            ),
                        },
                        ...(allowedFeatures[CampaignEditorSettingsTypes.SLOTS] && {
                            [CampaignEditorSettingsTypes.SLOTS]: slotValidationSchema(
                                campaign.addedProducts,
                                campaign.contents,
                                translations,
                                true
                            ),
                        }),
                    };

                    return validateAgainstSchemas(campaign, validationSchemas);
                })
            );

            const hasErrors = validationResults.some(errors => !isEmpty(errors));
            if (hasErrors) {
                const firstErrorIndex = validationResults.findIndex(errors => !isEmpty(errors));
                const firstError = validationResults[firstErrorIndex];

                if (firstError) {
                    const firstErrorKey = Object.keys(firstError)[0] as CampaignEditorSettingsTypes;
                    appDispatch(setActiveSectionAction(firstErrorKey));

                    // Switch to the child campaign that has errors (index 0 is parent, 1+ are children)
                    if (firstErrorIndex > 0) {
                        appDispatch(setCurrentCampaignIndexAction(firstErrorIndex - 1));
                    }
                }

                // All Formik will self validate
                appDispatch(setValidateAllFieldsStateAction(true));

                const validationMaps: Partial<CampaignTabValidation>[] = validationResults.map(errors => {
                    const validationState: Partial<CampaignTabValidation> = {};

                    Object.entries(errors).forEach(([key, value]) => {
                        validationState[key as CampaignEditorSettingsTypes] = !isEmpty(value);
                    });

                    return validationState;
                });

                appDispatch(
                    setBulkTabValidationStateAction(
                        validationMaps,
                        experimentLiveState !== 'EMPTY'
                    )
                );

                return;
            }

            // On Confirm Lets remove query from parameters
            if (router.asPath.includes('query') || router.asPath.includes('filterField') || router.asPath.includes('filterValue')) {
                const newQuery = { ...router.query };
                delete newQuery.query;
                delete newQuery.filterField;
                delete newQuery.filterValue;
                router.replace({ pathname: router.pathname, query: newQuery }, undefined, { shallow: true });
            }

            const campaignId = await appDispatch(saveCampaignAction());

            if (campaignId) {
                const targetPathname = `/visual-merchandising/campaigns?edit=${campaignId}&tool-menu=${activeSection}`;

                const shouldUpdateRoute = router.asPath !== targetPathname;

                if (shouldUpdateRoute) {
                    await router.replace(
                        `/visual-merchandising/campaigns?edit=${campaignId}&tool-menu=${activeSection}`,
                        undefined,
                        { shallow: true }
                    );
                    setOnEditorShell(true);
                }

                // For editorShell we don't call initCampaignEditor so we need to update campaign status
                if (shouldUpdateRoute || onEditorShell) {
                    appDispatch(setCampaignStatusAction(CampaignPublishStatus.UNPUBLISHED));
                    appDispatch(getPublishStatusAction(Number(campaignId)));
                }
                appDispatch(setEditorRedirectBlockedAction(false));
            }

        } catch (error) {
            // Do nothing as error handling is done inside saveCampaignAction
        }
    };

    /**
     * Determines whether the save button should be disabled.
     *
     * Disabled when:
     * - The campaign is LIVE or EXPIRED, and:
     *   - We're not updating the end date
     *   - We're not on the winner selected screen
     * - OR no allowed features are available (e.g., during initial load)
     */
    const isLiveOrExpired = ['LIVE', 'EXPIRED'].includes(experimentLiveState);
    const isEndDateUpdate = experimentOperationState === 'UPDATE_END_DATE';
    const hasSelectedWinnerScreen = !!selectedWinnerScreen;
    const hasAllowedFeatures = allowedFeatures && !isEmpty(allowedFeatures);

    const isDisabled =
        (isLiveOrExpired && !isEndDateUpdate && !hasSelectedWinnerScreen)
        || !hasAllowedFeatures
        || (!isLiveOrExpired && isRestrictedFeature)
        || (mode === 'create' || mode === 'edit');

    return (
        <Button
            type="submit"
            variant="contained"
            onClick={handleSubmit}
            sx={{ marginRight: '10px' }}
            startIcon={<Icons.SaveOutlined />}
            disabled={isDisabled}
        >
            {translations.campaignEditor!.saveCampaignLabel}
        </Button>
    );
};

export default SaveCampaignButton;
