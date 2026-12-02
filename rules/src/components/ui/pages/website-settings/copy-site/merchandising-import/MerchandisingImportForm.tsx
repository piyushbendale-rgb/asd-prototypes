import CopySiteStep from '@/enums/copy-site';
import React, { useEffect, useState } from 'react';
import { FormikErrors, FormikTouched } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { ImportMerchOrPersonalizationDataRequestSchema } from '@/dto/import-merch-data';
import Summary from '@/components/ui/pages/website-settings/copy-site/merchandising-import/Summary';
import Complete from '@/components/ui/pages/website-settings/copy-site/merchandising-import/Complete';
import Validation from '@/components/ui/pages/website-settings/copy-site/merchandising-import/Validation';
import SiteSelection from '@/components/ui/pages/website-settings/copy-site/merchandising-import/SiteSelection';
import { validationSchema } from '@/components/ui/pages/website-settings/copy-site/merchandising-import/validation-schema';
import { Tab, ButtonContainer, BodyWrapper } from '@/components/ui/pages/website-settings/copy-site/merchandising-import/style/CopyWebsiteForm.style';
import { importMerchOrPersonalizationDataAction, setMerchandisingImportFormAction, getSearchSpringWebsiteListAction, setIsCreateNewWebsiteAction } from '@/store/copy-site/action';

export type FormData = ImportMerchOrPersonalizationDataRequestSchema;

const MigrateWebsiteForm: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { isCopySiteValidationLoading, merchandisingImportFormState, isSiteConfigurationsLoading, isCopySiteValidationFailed } = useAppSelector((state: RootState) => state.copySiteState);

    const STEP_ORDER: CopySiteStep[] = [
        CopySiteStep.SITE_SELECTION,
        CopySiteStep.VALIDATION,
        CopySiteStep.SUMMARY,
        CopySiteStep.COMPLETE,
    ];

    const getNextStep = (current: CopySiteStep): CopySiteStep => {
        const index = STEP_ORDER.indexOf(current);
        return STEP_ORDER[index + 1] ?? current;
    };

    const getPreviousStep = (current: CopySiteStep): CopySiteStep => {
        const index = STEP_ORDER.indexOf(current);
        return STEP_ORDER[index - 1] ?? current;
    };

    const currentIndex = STEP_ORDER.indexOf(merchandisingImportFormState.step);
    const isLastStep = currentIndex === STEP_ORDER.length - 1;

    const handleCloseForm = () => {
        appDispatch(setMerchandisingImportFormAction({ type: 'CLOSE_FORM' }));
        appDispatch(setIsCreateNewWebsiteAction(false));
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            await appDispatch(importMerchOrPersonalizationDataAction(formData));
            await appDispatch(setMerchandisingImportFormAction({ type: 'FORM_RESETED' }));
            await appDispatch(
                setMerchandisingImportFormAction({
                    type: 'SET_STEP',
                    payload: CopySiteStep.COMPLETE,
                })
            );
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    const initialValues: FormData = {
        searchspringSiteId: '',
        athosSiteId: '',
    };

    const handleNextClick = async (
        setTouched: (
            _touched: FormikTouched<FormData>,
            _shouldValidate?: boolean
        ) => Promise<void | FormikErrors<FormData>>,
        validateForm: () => Promise<FormikErrors<FormData>>
    ) => {
        await setTouched(
            {
                searchspringSiteId: true,
                athosSiteId: true
            }, true);

        const errors = await validateForm();

        if (Object.keys(errors).length === 0) {
            appDispatch(
                setMerchandisingImportFormAction({
                    type: 'SET_STEP',
                    payload: getNextStep(merchandisingImportFormState.step),
                })
            );
        }
    };

    const handleBackClick = () => {
        appDispatch(
            setMerchandisingImportFormAction({
                type: 'SET_STEP',
                payload: getPreviousStep(merchandisingImportFormState.step),
            })
        );
    };

    useEffect(() => {
        appDispatch(getSearchSpringWebsiteListAction());
    }, [appDispatch]);

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations)}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                appDispatch(
                    setMerchandisingImportFormAction({
                        type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED',
                    })
                );
            }}
            DiscardConfirmationOpenDialog={merchandisingImportFormState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setMerchandisingImportFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.copySite!.importMerchandisingDiscardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.copySite!.importMerchandisingDiscardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.copySite!.importMerchandisingDiscardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.copySite!.importMerchandisingDiscardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, validateForm, setFieldValue, setTouched, setFieldTouched, resetForm }) => (
                <>
                    <Box sx={{ m: '0 32px' }}>
                        <Tabs
                            value={merchandisingImportFormState.step}
                            onChange={(_, value) => {
                                const clickedStep = value as CopySiteStep;
                                const currentIndex = STEP_ORDER.indexOf(merchandisingImportFormState.step);
                                const clickedIndex = STEP_ORDER.indexOf(clickedStep);
                                if (clickedIndex <= currentIndex) {
                                    appDispatch(
                                        setMerchandisingImportFormAction({
                                            type: 'SET_STEP',
                                            payload: clickedStep,
                                        })
                                    );
                                }
                            }}
                        >
                            {STEP_ORDER.map((step, index) => {
                                return (
                                    <Tab
                                        key={step}
                                        value={step}
                                        label={step}
                                        disableRipple
                                        isCompleted={index < currentIndex}
                                    />
                                );
                            })}
                        </Tabs>
                    </Box>
                    <BodyWrapper data-dialog='body'>
                        <TabPanel value={currentIndex} index={0}>
                            <SiteSelection
                                values={values}
                                touched={touched}
                                errors={errors}
                                setFieldValue={setFieldValue}
                                setFieldTouched={setFieldTouched}
                            />
                        </TabPanel>
                        <TabPanel value={currentIndex} index={1}>
                            <Validation values={values} />
                        </TabPanel>
                        <TabPanel value={currentIndex} index={2}>
                            <>
                                <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                                {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                                <Summary values={values} />
                            </>
                        </TabPanel>
                        <TabPanel value={currentIndex} index={3}>
                            <Complete
                                resetForm={resetForm}
                            />
                        </TabPanel>
                    </BodyWrapper>

                    {/* -------------------- ACTIONS -------------------- */}
                    <Box data-dialog='action'>
                        <ButtonContainer>
                            <Box>
                                {!isLastStep
                                    && <Button
                                        variant='outlined'
                                        disabled={isSaving}
                                        onClick={() => {
                                            appDispatch(
                                                setMerchandisingImportFormAction({
                                                    type: merchandisingImportFormState.edited
                                                        ? 'OPEN_DISCARD_DIALOG'
                                                        : 'CLOSE_FORM',
                                                })
                                            );
                                        }
                                        }
                                    >
                                        {translations.copySite!.copysiteDiscardButton}
                                    </Button>
                                }
                            </Box>
                            <Box>
                                {isLastStep
                                    ? <Button variant='contained' onClick={handleCloseForm}>
                                        {translations.copySite!.copysiteCloseButton}
                                    </Button>
                                    : <Button
                                        variant='outlined'
                                        disabled={currentIndex === 0 || isSaving}
                                        onClick={() => {
                                            if (currentIndex === 0) {
                                                appDispatch(
                                                    setMerchandisingImportFormAction({
                                                        type: merchandisingImportFormState.edited
                                                            ? 'OPEN_DISCARD_DIALOG'
                                                            : 'CLOSE_FORM',
                                                    })
                                                );
                                            } else {
                                                handleBackClick();
                                            }
                                        }}
                                    >
                                        {translations.copySite!.copysiteBackButton}
                                    </Button>
                                }
                                {!isLastStep
                                    && merchandisingImportFormState.step === CopySiteStep.SUMMARY
                                    ? <SubmitButton isSaving={isSaving}>
                                        {translations.copySite!.copysiteSubmitButton}
                                    </SubmitButton>
                                    : !isLastStep
                                        ? <Button
                                            variant='contained'
                                            disabled={
                                                (isSiteConfigurationsLoading
                                                    || (merchandisingImportFormState.step === CopySiteStep.VALIDATION))
                                                && (isCopySiteValidationFailed || isCopySiteValidationLoading)}
                                            onClick={() => handleNextClick(setTouched, validateForm)}
                                            endIcon={<Icons.ArrowForwardOutlined fontSize='small' />}
                                        >
                                            {translations.copySite!.copysiteNextButton}
                                        </Button>
                                        : ''
                                }
                            </Box>
                        </ButtonContainer>
                    </Box>
                </>
            )}
        </DialogForm >
    );
};

export default MigrateWebsiteForm;
