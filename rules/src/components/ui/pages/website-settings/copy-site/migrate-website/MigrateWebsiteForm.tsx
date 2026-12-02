import CopySiteStep from '@/enums/copy-site';
import React, { useEffect, useState } from 'react';
import { FormikErrors, FormikTouched } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { StartSiteCopyRequestSchema } from '@/dto/site-copy';
import { CopyWebsiteOption } from '@/enums/copy-site-search';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import Summary from '@/components/ui/pages/website-settings/copy-site/migrate-website/Summary';
import Complete from '@/components/ui/pages/website-settings/copy-site/migrate-website/Complete';
import Validation from '@/components/ui/pages/website-settings/copy-site/migrate-website/Validation';
import SiteSelection from '@/components/ui/pages/website-settings/copy-site/migrate-website/SiteSelection';
import { COPY_WEBSITE_SECTIONS } from '@/components/ui/pages/website-settings/copy-site/migrate-website/constants';
import { validationSchema } from '@/components/ui/pages/website-settings/copy-site/migrate-website/validation-schema';
import WebsiteConfiguration from '@/components/ui/pages/website-settings/copy-site/migrate-website/WebsiteConfiguration';
import SolutionConfiguration from '@/components/ui/pages/website-settings/copy-site/migrate-website/SolutionConfiguration';
import { Tab, ButtonContainer, BodyWrapper } from '@/components/ui/pages/website-settings/copy-site/migrate-website/style/CopyWebsiteForm.style';
import { startSiteCopyOrMigrateAction, setMigrateWebsiteFormAction, getSearchSpringWebsiteListAction, setIsCreateNewWebsiteAction } from '@/store/copy-site/action';

export type FormData = StartSiteCopyRequestSchema;

const MigrateWebsiteForm: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { isCopySiteValidationLoading, isSearchSpringWebsiteListLoading, migrateWebsiteFormState, isCreateNewWebsite, isCopySiteValidationFailed } = useAppSelector((state: RootState) => state.copySiteState);

    const STEP_ORDER: CopySiteStep[] = [
        CopySiteStep.SITE_SELECTION,
        CopySiteStep.VALIDATION,
        CopySiteStep.WEBISTECONFIGURATION,
        CopySiteStep.SOLUTIONCONFIGURATION,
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

    const currentIndex = STEP_ORDER.indexOf(migrateWebsiteFormState.step);
    const isLastStep = currentIndex === STEP_ORDER.length - 1;

    const handleCloseForm = () => {
        appDispatch(setMigrateWebsiteFormAction({ type: 'CLOSE_FORM' }));
        appDispatch(setIsCreateNewWebsiteAction(false));
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            if (isCreateNewWebsite) {
                await appDispatch(startSiteCopyOrMigrateAction({ ...formData, targetSiteId: null }));
            } else {
                const { newWebsiteData: _newWebsiteData, ...payload } = formData;
                await appDispatch(startSiteCopyOrMigrateAction(payload));
            }
            await appDispatch(setMigrateWebsiteFormAction({ type: 'FORM_RESETED' }));
            await appDispatch(
                setMigrateWebsiteFormAction({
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
        sourceSiteId: '',
        targetSiteId: null,
        migration: true,
        copyFeatures: COPY_WEBSITE_SECTIONS
            .flatMap(section => section.options)
            .filter(option => option !== CopyWebsiteOption.ALL_CAMPAIGNS),
        newWebsiteData: {
            domainName: '',
            currencyCode: '',
            industry: '',
            platform: '',
            implementationType: '',
            clusters: []
        },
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
                sourceSiteId: true,
                ...(isCreateNewWebsite
                    ? {
                        newWebsiteData: {
                            domainName: true,
                            ...(migrateWebsiteFormState.step === CopySiteStep.WEBISTECONFIGURATION
                                ? {
                                    platform: true,
                                    implementationType: true,
                                    clusters: true,
                                }
                                : {}),
                        },
                    }
                    : {
                        targetSiteId: true,
                    }),
            } as FormikTouched<StartSiteCopyRequestSchema>,
            true
        );

        const errors = await validateForm();

        if (Object.keys(errors).length === 0) {
            appDispatch(
                setMigrateWebsiteFormAction({
                    type: 'SET_STEP',
                    payload: getNextStep(migrateWebsiteFormState.step),
                })
            );
        }
    };

    const handleBackClick = () => {
        appDispatch(
            setMigrateWebsiteFormAction({
                type: 'SET_STEP',
                payload: getPreviousStep(migrateWebsiteFormState.step),
            })
        );
    };

    useEffect(() => {
        appDispatch(getSearchSpringWebsiteListAction());
    }, [appDispatch]);

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations, isCreateNewWebsite, migrateWebsiteFormState.step)}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                appDispatch(
                    setMigrateWebsiteFormAction({
                        type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED',
                    })
                );
            }}
            DiscardConfirmationOpenDialog={migrateWebsiteFormState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setMigrateWebsiteFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.copySite!.migrateSiteDiscardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.copySite!.migrateSiteDiscardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.copySite!.migrateSiteDiscardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.copySite!.migrateSiteDiscardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, validateForm, handleChange, setFieldValue, setTouched, setFieldTouched, resetForm }) => (
                <>
                    <Box sx={{ m: '0 32px' }}>
                        <Tabs
                            value={migrateWebsiteFormState.step}
                            onChange={(_, value) => {
                                const clickedStep = value as CopySiteStep;
                                const currentIndex = STEP_ORDER.indexOf(migrateWebsiteFormState.step);
                                const clickedIndex = STEP_ORDER.indexOf(clickedStep);
                                if (clickedIndex <= currentIndex) {
                                    appDispatch(
                                        setMigrateWebsiteFormAction({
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
                                handleChange={handleChange}
                                errors={errors}
                                setFieldValue={setFieldValue}
                                setFieldTouched={setFieldTouched}
                            />
                        </TabPanel>
                        <TabPanel value={currentIndex} index={1}>
                            <Validation values={values} />
                        </TabPanel>
                        <TabPanel value={currentIndex} index={2}>
                            <WebsiteConfiguration
                                values={values}
                                touched={touched}
                                errors={errors}
                                setFieldValue={setFieldValue}
                                setFieldTouched={setFieldTouched}
                            />
                        </TabPanel>
                        <TabPanel value={currentIndex} index={3}>
                            <SolutionConfiguration
                                values={values}
                                touched={touched}
                                errors={errors}
                                handleChange={handleChange}
                                setFieldValue={setFieldValue}
                                setFieldTouched={setFieldTouched}
                            />
                        </TabPanel>
                        <TabPanel value={currentIndex} index={4}>
                            <>
                                <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                                {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                                <Summary values={values} />
                            </>
                        </TabPanel>
                        <TabPanel value={currentIndex} index={5}>
                            <Complete resetForm={resetForm} />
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
                                                setMigrateWebsiteFormAction({
                                                    type: migrateWebsiteFormState.edited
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
                                                    setMigrateWebsiteFormAction({
                                                        type: migrateWebsiteFormState.edited
                                                            ? 'OPEN_DISCARD_DIALOG'
                                                            : 'CLOSE_FORM',
                                                    })
                                                );
                                                appDispatch(setIsCreateNewWebsiteAction(false));
                                            } else {
                                                handleBackClick();
                                            }
                                        }}
                                    >
                                        {translations.copySite!.copysiteBackButton}
                                    </Button>
                                }
                                {!isLastStep && (
                                    migrateWebsiteFormState.step === CopySiteStep.SUMMARY
                                        ? <SubmitButton isSaving={isSaving}>
                                            {translations.copySite!.copysiteSubmitButton}
                                        </SubmitButton>
                                        : <Button
                                            variant='contained'
                                            disabled={
                                                (isSearchSpringWebsiteListLoading
                                                    || (migrateWebsiteFormState.step === CopySiteStep.VALIDATION))
                                                && (isCopySiteValidationFailed || isCopySiteValidationLoading)}
                                            onClick={() => handleNextClick(setTouched, validateForm)}
                                            endIcon={<Icons.ArrowForwardOutlined fontSize='small' />}
                                        >
                                            {translations.copySite!.copysiteNextButton}
                                        </Button>
                                )}
                            </Box>
                        </ButtonContainer>
                    </Box>
                </>
            )}
        </DialogForm>
    );
};

export default MigrateWebsiteForm;
