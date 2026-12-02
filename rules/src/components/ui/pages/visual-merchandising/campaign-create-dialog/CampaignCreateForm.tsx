import * as React from 'react';
import { FormikHelpers } from 'formik';
import { useRouter } from 'next/router';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import { ExperimentalFlagType } from '@/enums/experimental-flag-type';
import Button from '@/components/ui/common/elements/input/Button/Index';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { CampaignContextSelectFormData } from '@/store/campaign-editor/slice';
import { useAppSelector, useAppDispatch, RootState, useTranslation, useFields } from '@/store';
import ScrollToFormValidationError from '@/components/ui/common/scroll-to-form-validation-error/Index';
import CampaignTypeSelect from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/CampaignTypeSelect';
import { validationSchema } from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/validation-schema';
import { Body } from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/styles/CampaignCreateForm.style';
import SearchCampaignCreate from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/SearchCampaignCreate';
import SegmentCampaignCreate from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/SegmentCampaignCreate';
import CategoryCampaignCreate from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/CategoryCampaignCreate';
import LocationCampaignCreate from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/LocationCampaignCreate';
import { setCampaignTypeSelectFormAction, setCampaignEditorDialogAction, setCampaignContextSelectFormDataAction, createCampaignObjectAction } from '@/store/campaign-editor/action';

const CampaignCreateForm = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { campaignTypeSelectFormState } = useAppSelector((state: RootState) => state.campaignEditorState);
    const { firstGlobalCampaign } = useAppSelector((state: RootState) => state.campaignsState);
    const campaignsMap = useSyncExternalWindowStore('campaignsMap');
    const { fieldStats } = useFields();
    const router = useRouter();

    const selectCampaignType = async (values: CampaignContextSelectFormData, setFieldValue: FormikHelpers<CampaignContextSelectFormData>['setFieldValue']) => {
        switch (values.triggerType) {
            case CampaignTriggerType.SEARCH:
                appDispatch(setCampaignTypeSelectFormAction({ type: 'SET_CAMPAIGN_FORM_TYPE', formType: 'search' }));
                setFieldValue('triggers.queries', [{ type: 'exact', value: '' }]);
                return;

            case CampaignTriggerType.FILTER:
                appDispatch(setCampaignTypeSelectFormAction({ type: 'SET_CAMPAIGN_FORM_TYPE', formType: 'category' }));
                setFieldValue('triggers.filters', [{ field: '', value: '' }]);
                return;

            case CampaignTriggerType.LOCATION:
                appDispatch(setCampaignTypeSelectFormAction({ type: 'SET_CAMPAIGN_FORM_TYPE', formType: 'location' }));
                return;

            case CampaignTriggerType.TAG:
                appDispatch(setCampaignTypeSelectFormAction({ type: 'SET_CAMPAIGN_FORM_TYPE', formType: 'segment' }));
                setFieldValue('triggers.tags', [{ tag: '' }]);
                return;

            case CampaignTriggerType.LANDING:
                appDispatch(setCampaignContextSelectFormDataAction(values));
                handleCampaignEditor(values);
                return;
        }
    };

    const handleCampaignEditor = async (values: CampaignContextSelectFormData) => {
        appDispatch(createCampaignObjectAction(
            values.triggerType,
            values.triggers,
            campaignsMap?.[firstGlobalCampaign ?? 0]?.boosts,
            ExperimentalFlagType.EMPTY
        ));
        await router.push(
            '/visual-merchandising/campaigns?tool-menu=campaign',
            undefined,
            { shallow: true }
        );
        appDispatch(setCampaignEditorDialogAction({ type: 'OPEN_EDITOR_DIALOG' }));
    };

    const initialValues: CampaignContextSelectFormData = {
        triggerType: CampaignTriggerType.BLANK,
        triggers: {
            queries: [],
            tags: [],
            locations: [],
            filters: []
        }
    };

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(campaignTypeSelectFormState.formType, translations, fieldStats)}
            onSubmit={(values, { resetForm }) => {
                appDispatch(setCampaignContextSelectFormDataAction(values));
                handleCampaignEditor(values);
                resetForm();
            }}
            formEdited={(isChangeTracked) => {
                appDispatch(setCampaignTypeSelectFormAction({ type: isChangeTracked ? 'FORM_CAMPAIGN_TYPE_EDITED' : 'FORM_CAMPAIGN_TYPE_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={campaignTypeSelectFormState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setCampaignTypeSelectFormAction({ type: 'CLOSE_CAMPAIGN_TYPE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={() => appDispatch(setCampaignTypeSelectFormAction({ type: 'CLOSE_CAMPAIGN_TYPE_FORM' }))}
            DiscardConfirmationText={translations.campaignCreate!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.campaignCreate!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.campaignCreate!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.campaignCreate!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, setFieldValue, setFieldTouched, submitForm, setErrors, setTouched }) => {
                return (
                    <>
                        <ScrollToFormValidationError />
                        <Body data-dialog={campaignTypeSelectFormState.formType === 'category' ? '' : 'body'}>
                            {/* First Step */}
                            {
                                campaignTypeSelectFormState.formType === 'campaign-select'
                                && <CampaignTypeSelect
                                    setFieldValue={setFieldValue}
                                    triggerType={values.triggerType}
                                />
                            }
                            {/* Second Steps */}
                            {
                                campaignTypeSelectFormState.formType === 'search'
                                && <SearchCampaignCreate
                                    errors={errors}
                                    touched={touched}
                                    setFieldValue={setFieldValue}
                                    setFieldTouched={setFieldTouched}
                                    values={values}
                                />
                            }
                            {
                                campaignTypeSelectFormState.formType === 'segment'
                                && <SegmentCampaignCreate
                                    errors={errors}
                                    touched={touched}
                                    setFieldValue={setFieldValue}
                                    setFieldTouched={setFieldTouched}
                                    values={values}
                                />
                            }
                            {
                                campaignTypeSelectFormState.formType === 'location'
                                && <LocationCampaignCreate
                                    setFieldValue={setFieldValue}
                                />
                            }
                            {
                                campaignTypeSelectFormState.formType === 'category'
                                && <CategoryCampaignCreate
                                    errors={errors}
                                    touched={touched}
                                    setErrors={setErrors}
                                    setTouched={setTouched}
                                    setFieldValue={setFieldValue}
                                    setFieldTouched={setFieldTouched}
                                    values={values}
                                />
                            }
                        </Body>

                        <Box data-dialog='action'>
                            <Button
                                startIcon={campaignTypeSelectFormState.formType !== 'campaign-select' ? <Icons.KeyboardBackspace /> : ''}
                                variant='outlined'
                                data-automationtestid='form-discardbutton'
                                onClick={() => {
                                    if (campaignTypeSelectFormState.formType === 'campaign-select') {  // Discard
                                        appDispatch(setCampaignTypeSelectFormAction(
                                            {
                                                type: campaignTypeSelectFormState.edited
                                                    ? 'OPEN_CAMPAIGN_TYPE_DISCARD_DIALOG'
                                                    : 'CLOSE_CAMPAIGN_TYPE_FORM'
                                            }
                                        ));
                                    } else {
                                        setFieldValue('triggers', initialValues.triggers);
                                        appDispatch(setCampaignTypeSelectFormAction(
                                            {
                                                type: 'SET_CAMPAIGN_FORM_TYPE',
                                                formType: 'campaign-select'
                                            }
                                        ));
                                        setErrors({});
                                        setTouched({});
                                    }
                                }}
                            >
                                {
                                    campaignTypeSelectFormState.formType === 'campaign-select'
                                        ? translations.campaignCreate!.createCampaignDialogDiscardBtn
                                        : translations.campaignCreate!.createCampaignDialogBackBtn
                                }
                            </Button>

                            <Button
                                variant='contained'
                                disabled={values.triggerType === CampaignTriggerType.BLANK
                                    || (
                                        campaignTypeSelectFormState.formType === 'location'
                                            && values.triggers.locations.length === 0
                                            ? true
                                            : false
                                    )
                                }
                                data-automationtestid='form-continuebutton1'
                                onClick={() => {
                                    campaignTypeSelectFormState.formType === 'campaign-select'
                                        ? selectCampaignType(values, setFieldValue)
                                        : submitForm();
                                }}
                            >
                                {translations.campaignCreate!.createCampaignDialogContinueBtn}
                            </Button>
                        </Box>
                    </>
                );
            }}
        </DialogForm>
    );
};

export default CampaignCreateForm;
