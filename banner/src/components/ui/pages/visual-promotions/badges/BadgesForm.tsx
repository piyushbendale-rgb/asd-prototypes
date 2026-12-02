import delay from 'lodash/delay';
import Step from '@/enums/badges';
import React, { useState } from 'react';
import Note from '@/components/ui/common/note/Index';
import { FormikErrors, FormikTouched } from 'formik';
import { Badge, FormattedTemplate } from '@/models/Badge';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import DesignStep from '@/components/ui/pages/visual-promotions/badges/DesignStep';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import BehaviorStep from '@/components/ui/pages/visual-promotions/badges/BehaviorStep';
import { ruleInitialValue } from '@/components/ui/pages/visual-promotions/badges/constants';
import { createBadgeAction, setFormAction, updateBadgeAction } from '@/store/badges/action';
import { validationSchema } from '@/components/ui/pages/visual-promotions/badges/validation-schema';

export type FormData = Omit<Badge, 'id' | 'priority' | 'updatedAt'>

const BadgesForm: React.FC<{}> = () => {
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [currentStep, setCurrentStep] = useState<string>(Step.DESIGN_STEP);
    const {
        templates,
        currentBadge,
        formState
    } = useAppSelector((state: RootState) => state.badgesState);
    const [addSecondCondition, setAddSecondCondition] = useState<boolean>(
        currentBadge?.rules.rules
            ? currentBadge?.rules.rules.length > 1
            : false
    );
    const [dialogErrors, setDialogErrors] = useState<Array<string>>([]);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    const handleCloseForm = () => {
        delay(() => appDispatch(setFormAction({ type: 'CLOSE_FORM' })), 500);
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            if (formState.formType === 'edit' && currentBadge) {
                const oldLocation = currentBadge?.location;
                const newLocation = formData.location;
                const isLocationChanged = oldLocation !== newLocation;
                const priority = isLocationChanged ? 1 : currentBadge.priority;
                await appDispatch(updateBadgeAction({
                    ...currentBadge,
                    ...formData,
                    priority
                }));
            } else {
                await appDispatch(createBadgeAction({
                    ...formData,
                    priority: 1
                }));
            }
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };
    const initialValues: FormData = {
        'name': currentBadge?.name ?? '',
        'labelType': currentBadge?.labelType ?? 'text',
        'labelValue': currentBadge?.labelValue ?? '',
        'tag': currentBadge?.tag ?? '',
        enabled: currentBadge?.enabled ?? true,
        'templateId': currentBadge?.templateId ?? -1,
        'properties': currentBadge
            ? Object.keys(currentBadge?.properties)
                .reduce((acc, key) => ({ ...acc, [key]: currentBadge.properties[key] }), {})
            : {},
        'location': currentBadge?.location ?? '',
        'rules': {
            'type': 'rule-group',
            'logicalOperator': currentBadge?.rules.logicalOperator ?? '',
            'rules': currentBadge?.rules.rules ?? [
                { ...ruleInitialValue }
            ]
        }
    };

    const handleNextClick = async (
        setTouched: (_touched: FormikTouched<FormData>, _shouldValidate?: boolean) => Promise<void | FormikErrors<FormData>>,
        values: FormData,
        validateForm: (_values?: any) => Promise<FormikErrors<FormData>>,
        setFieldValue: (_field: string, _value: any, _shouldValidate?: boolean) => Promise<void | FormikErrors<FormData>>) => {
        const currentSelectedTemplate = templates?.find((t: FormattedTemplate) => t.id === values.templateId);
        setTouched({
            name: true,
            templateId: true,
            location: true,
            properties: currentSelectedTemplate
                ? currentSelectedTemplate.properties?.reduce((acc, property) => ({ ...acc, [property.name]: true }), {})
                : {}
        });
        const errors = await validateForm();
        if (Object.keys(errors).length === 0) {
            if (!values.labelValue && currentSelectedTemplate?.labelConfig.enabled) {
                setFieldValue('labelValue', values.name);
            }
            setCurrentStep(Step.BEHAVIOR_STEP);
        }
    };

    const handleBackClick = () => setCurrentStep(Step.DESIGN_STEP);

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations, templates, currentStep)}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.badges!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.badges!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.badges!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.badges!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, validateForm, setFieldValue, setTouched, setFieldTouched }) => (
                <>
                    {/* Dialog Body */}
                    <Box data-dialog="body">
                        <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                        {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                        <Note>
                            <Typography>
                                {translations.badges!.badgesFormNote}
                            </Typography>
                        </Note>
                        <Box sx={{ m: '12px 32px 0 32px' }}>
                            <Tabs value={currentStep} onChange={(event: React.SyntheticEvent, newValue: string) => {
                                if (newValue === Step.DESIGN_STEP) {
                                    handleBackClick();
                                } else {
                                    handleNextClick(setTouched, values, validateForm, setFieldValue);
                                }
                            }} aria-label="badge form tabs">
                                <Tab value={Step.DESIGN_STEP} data-automationtestid={Step.DESIGN_STEP} label={translations.badges!.badgesFormBadgeDesign} />
                                <Tab value={Step.BEHAVIOR_STEP} data-automationtestid={Step.BEHAVIOR_STEP} label={translations.badges!.badgesFormBadgeBehavior} />
                            </Tabs>
                        </Box>
                        {currentStep === Step.DESIGN_STEP
                            ? <DesignStep
                                values={values}
                                touched={touched}
                                errors={errors}
                                setFieldValue={setFieldValue}
                                setFieldTouched={setFieldTouched}
                            />
                            : <BehaviorStep
                                values={values}
                                touched={touched}
                                errors={errors}
                                setFieldValue={setFieldValue}
                                setFieldTouched={setFieldTouched}
                                addSecondCondition={addSecondCondition}
                                setAddSecondCondition={setAddSecondCondition}
                            />
                        }
                    </Box>
                    {/* Dialog Action */}
                    <Box data-dialog="action">
                        {currentStep === Step.DESIGN_STEP
                            ? <>
                                <Button
                                    variant="outlined"
                                    onClick={() => {
                                        appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
                                    }}
                                    data-automationtestid='form-cancelbutton'
                                >
                                    {translations.badges!.cancelLabel}
                                </Button>
                                <Button
                                    variant="contained"
                                    data-automationtestid='form-nextbutton'
                                    onClick={() => {
                                        handleNextClick(setTouched, values, validateForm, setFieldValue);
                                    }}
                                    endIcon={<Icons.East fontSize='small' />}
                                >
                                    {translations.badges!.createFormNextStepButtonLabel}
                                </Button>
                            </>
                            : <>
                                <Button
                                    disabled={isSaving}
                                    variant="outlined"
                                    onClick={handleBackClick}
                                    data-automationtestid='form-backbutton'
                                    startIcon={<Icons.West fontSize='small' />}
                                >
                                    {translations.badges!.createFormBackStepButtonLabel}
                                </Button>
                                <SubmitButton
                                    isSaving={isSaving}
                                    data-automationtestid='form-createbutton'
                                >
                                    {
                                        currentBadge
                                            ? translations.badges!.updateFormSaveBadgeButtonLabel
                                            : translations.badges!.createFormSaveBadgeButtonLabel
                                    }
                                </SubmitButton>
                            </>
                        }
                    </Box>
                </>
            )}
        </DialogForm>
    );
};

export default BadgesForm;
