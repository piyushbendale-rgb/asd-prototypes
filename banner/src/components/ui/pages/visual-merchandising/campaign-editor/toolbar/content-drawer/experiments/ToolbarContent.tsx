import React from 'react';
import { isEmpty } from '@/utils/object';
import { Experiment } from '@/models/Experiment';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import { AutoSave } from '@/components/ui/common/auto-save/Index';
import { Form, Formik, FormikErrors, FormikTouched } from 'formik';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import LockableWrapper from '@/components/ui/pages/visual-merchandising/campaign-editor/LockableWrapper';
import { setCampaignEditorErrorStateAction, setTabValidationStateAction } from '@/store/campaign-editor/action';
import { MaxActiveGlobalExperimentLimit } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/constants';
import ExperimentEditor from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/ExperimentEditor';
import { validationSchema } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/validation-schema';
import { Container, Note } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/styles/ToolbarContent.style';
import { setExperimentDateChangeStateAction, setCurrentExperimentAction, createCampaignVariationsAction } from '@/store/campaign-editor/experiment-action';

export type FormData = Pick<Experiment, 'startAt' | 'endAt' | 'name'>

const ToolbarContent = () => {
    const {
        experimentLiveState,
        currentExperiment,
        validateAllFields,
        campaignEditorErrorState,
        parentCampaignEditorState,
        campaignConflicts,
        previewCampaign,
        slotSelectionState: { mode }
    } = useAppSelector((state: RootState) => state.campaignEditorState);
    const { firstGlobalCampaign } = useAppSelector((state: RootState) => state.campaignsState);
    const campaignsMap = useSyncExternalWindowStore('campaignsMap');
    const { activeExperimentByCampaignId } = useAppSelector((state: RootState) => state.experimentsState);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const currentFormikErrors = campaignEditorErrorState[CampaignEditorSettingsTypes.EXPERIMENTS];

    const isBoostRuleMissing = parentCampaignEditorState?.triggerType !== CampaignTriggerType.GLOBAL
        && (campaignsMap?.[firstGlobalCampaign ?? 0]?.boosts?.length ?? 0) > 0
        && parentCampaignEditorState.boosts?.length === 0;

    const hasInvalidParentBoosts = parentCampaignEditorState.boosts.some(
        boost =>
            boost.field &&
            ['=', '!='].includes(boost.operator) &&
            !boost.operand?.length
    );

    const handleErrors = (errors: FormikErrors<FormData>, touched: FormikTouched<FormData>) => {
        appDispatch(setTabValidationStateAction('experiments', !isEmpty((errors))));
        appDispatch(setCampaignEditorErrorStateAction({ sectionType: CampaignEditorSettingsTypes.EXPERIMENTS, errors, touched }));
    };

    const handleSubmit = ({ name, startAt, endAt }: FormData) => {
        if (endAt) {
            appDispatch(setExperimentDateChangeStateAction(endAt));
        }

        appDispatch(setCurrentExperimentAction({ name, startAt, endAt }));
    };

    let initialValues: FormData = {
        name: '',
        startAt: '',
        endAt: '',
    };

    if (['LIVE', 'EXPIRED', 'DRAFT', 'UNSAVED'].includes(experimentLiveState)) {
        initialValues = {
            name: currentExperiment?.name ?? '',
            startAt: currentExperiment?.startAt ?? '',
            endAt: currentExperiment?.endAt ?? '',
        };
    }

    return (
        <LockableWrapper isLocked={['LIVE', 'EXPIRED'].includes(experimentLiveState)} editableFields={true}>
            <Formik
                onSubmit={() => { }}
                initialValues={initialValues}
                initialErrors={currentFormikErrors.errors as FormikErrors<FormData>}
                initialTouched={currentFormikErrors.touched as FormikTouched<FormData>}
                enableReinitialize={true}
                validationSchema={validationSchema(translations, parentCampaignEditorState.startAt, parentCampaignEditorState.endAt)}
            >
                {({ values, errors, touched, setFieldValue, setFieldTouched, handleChange }) => {
                    return (
                        <Form data-automationtestid='form'>
                            {/* Create New Experiment */}
                            {
                                experimentLiveState === 'EMPTY'
                                && <Container>
                                    <Typography>{translations.campaignEditor!.experimentNoExperimentRunningTitle}</Typography>
                                    <Typography>{translations.campaignEditor!.experimentNoExperimentRunningSubTitle}</Typography>
                                    <Button
                                        variant="contained"
                                        disabled={Object.keys(
                                            activeExperimentByCampaignId).length >= MaxActiveGlobalExperimentLimit
                                            || parentCampaignEditorState.title === ''
                                            || isBoostRuleMissing
                                            || campaignConflicts.conflict
                                            || previewCampaign
                                            || mode !== null
                                            || hasInvalidParentBoosts
                                        }
                                        onClick={() => appDispatch(createCampaignVariationsAction())}
                                    >
                                        {translations.campaignEditor!.experimentNewExperimentButtonLabel}
                                    </Button>

                                    {
                                        Object.keys(activeExperimentByCampaignId).length >= MaxActiveGlobalExperimentLimit
                                        && (
                                            <Note>
                                                <Typography>
                                                    {translations.campaignEditor!.experimentLimitionNoteText}
                                                </Typography>
                                            </Note>
                                        )
                                    }
                                    {
                                        hasInvalidParentBoosts
                                        && (
                                            <Note>
                                                <Typography>
                                                    {translations.campaignEditor!.experimentInvalidParentBoostsNoteText}
                                                </Typography>
                                            </Note>
                                        )
                                    }
                                    {
                                        Object.keys(activeExperimentByCampaignId).length < MaxActiveGlobalExperimentLimit
                                        && (
                                            isBoostRuleMissing
                                            || parentCampaignEditorState.title === ''
                                            || campaignConflicts.conflict
                                        )
                                        && (
                                            <Note>
                                                <Typography>
                                                    {
                                                        campaignConflicts.conflict
                                                        && translations.campaignEditor!.experimentConflictNoteText
                                                    }
                                                    {
                                                        !campaignConflicts.conflict
                                                        && translations.campaignEditor!.experimentRequirementsText.replace(
                                                            '__requirements__',
                                                            [
                                                                !parentCampaignEditorState.title
                                                                && translations.campaignEditor!.experimentCampaignTitleText,
                                                                isBoostRuleMissing
                                                                && translations.campaignEditor!.experimentCampaignBoostRulesText
                                                            ]
                                                                .filter(Boolean)
                                                                .join(translations.campaignEditor!.experimentAndRequirementsText)
                                                        )
                                                    }
                                                </Typography>
                                            </Note>
                                        )
                                    }
                                </Container>
                            }

                            {/* Experiment Created and Its not a winner selected screen */}
                            {experimentLiveState !== 'EMPTY'
                                && <ExperimentEditor
                                    values={values}
                                    errors={errors}
                                    touched={touched}
                                    handleChange={handleChange}
                                    setFieldValue={setFieldValue}
                                    setFieldTouched={setFieldTouched}
                                />
                            }
                            <AutoSave
                                handleSubmit={handleSubmit}
                                handleErrors={handleErrors}
                                resetState={experimentLiveState === 'EMPTY'}
                                validateAllFields={validateAllFields}
                            />
                        </Form>
                    );
                }}
            </Formik>
        </LockableWrapper >
    );
};

export default ToolbarContent;
