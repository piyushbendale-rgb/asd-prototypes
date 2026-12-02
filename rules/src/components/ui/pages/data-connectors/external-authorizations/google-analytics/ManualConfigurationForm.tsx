import { useState } from 'react';
import { ErrorMessage } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import FormControl from '@/components/ui/common/elements/form/FormControl';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import { GoogleAnalyticsSettingsV2 } from '@/models/GoogleAnalyticsSettingsV2';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { DialogContainerBox } from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/style/GoogleAnalyticsForm.style';
import { validationSchema } from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/manual-configuration-validation-schema';
import { createGoogleAnalyticsSettingsV2Action, updateGoogleAnalyticsSettingsV2Action, setFormAction, toggleSingleConfigurationIsLoadingStateAction } from '@/store/google-analytics-settings-v2/action';
import { CheckboxContainer, Container, FormControlWrapper, Title, AdminTitle } from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/style/ManualConfigurationForm.style';

const ManualConfigurationForm: React.FC = () => {
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const { googleAnalyticsSettingsV2, formState, currentSiteId, configurationsBySite } = useAppSelector((state: RootState) => state.googleAnalyticsSettingsV2State);

    const handleCloseForm = () => {
        appDispatch(setFormAction({ type: 'CLOSE_FORM' }));
        appDispatch(toggleSingleConfigurationIsLoadingStateAction(true));
    };

    const handleSubmit = async (formData: GoogleAnalyticsSettingsV2) => {
        try {
            setIsSaving(true);
            if (googleAnalyticsSettingsV2) {
                await appDispatch(updateGoogleAnalyticsSettingsV2Action(formData, currentSiteId ?? ''));
            } else {
                await appDispatch(createGoogleAnalyticsSettingsV2Action(formData, currentSiteId ?? ''));
            }
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    const initialValues: GoogleAnalyticsSettingsV2 = {
        accountId: configurationsBySite?.accountId ?? '',
        propertyId: configurationsBySite?.propertyId ?? '',
        audience: configurationsBySite?.audience ?? '',
        siteSearchEvent: configurationsBySite?.siteSearchEvent ?? '',
        enabled: configurationsBySite?.enabled ?? false,
        usePagePathPlusQueryString: configurationsBySite?.usePagePathPlusQueryString ?? false
    };

    return (
        <DialogForm
            initialValues={initialValues}
            enableReinitialize
            validationSchema={() => validationSchema(translations)}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.googleAnalyticsConfigurations!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.googleAnalyticsConfigurations!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.googleAnalyticsConfigurations!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.googleAnalyticsConfigurations!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, touched, values, handleChange, setFieldTouched }) => {
                return (
                    <>
                        <DialogContainerBox>
                            {/* Dialog Body */}
                            <Box>
                                <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                                {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                                <AdminTitle>
                                    <Title>Manual Configuration</Title>
                                    <Icons.LockOutlined />
                                </AdminTitle>
                                <FormControlWrapper >
                                    <FormControl>
                                        <CheckboxContainer>
                                            <Checkbox
                                                checked={values.enabled}
                                                onChange={handleChange}
                                                name='enabled'
                                                size='large'
                                                color='primary'
                                            />
                                            <label htmlFor='enabled'>
                                                {translations.googleAnalyticsConfigurations!.googleAnalyticsEnabledLabel}
                                            </label>
                                        </CheckboxContainer>
                                    </FormControl>
                                    <FormControl>
                                        <CheckboxContainer>
                                            <Checkbox
                                                checked={values.usePagePathPlusQueryString}
                                                onChange={handleChange}
                                                name='usePagePathPlusQueryString'
                                                size='large'
                                                color='primary'
                                            />
                                            <label htmlFor='siteSearchEvent'>
                                                {translations.googleAnalyticsConfigurations!.googleAnalyticsSiteSearchEventLabel}
                                                <span> (www.website.com/category.aspx?category=name)</span>
                                            </label></CheckboxContainer>

                                    </FormControl>
                                    <Container>
                                        <FormControl>
                                            <label htmlFor='accountId'>
                                                {translations.googleAnalyticsConfigurations!.googleAnalyticsAccountIDLabel}
                                            </label>
                                            <TextField
                                                name='accountId'
                                                size='small'
                                                variant='outlined'
                                                value={values.accountId}
                                                placeholder={translations.googleAnalyticsConfigurations!.googleAnalyticsAccountIDPlaceholder}
                                                onChange={handleChange}
                                                onKeyDown={() => setFieldTouched('accountId')}
                                                error={
                                                    (errors.accountId && touched.accountId) ||
                                                    false
                                                }
                                                helperText={<ErrorMessage name='accountId' />}
                                            />
                                        </FormControl>
                                        <FormControl>
                                            <label htmlFor='propertyId'>
                                                {translations.googleAnalyticsConfigurations!.googleAnalyticsPropertyIDLabel}
                                            </label>
                                            <TextField
                                                name='propertyId'
                                                size='small'
                                                variant='outlined'
                                                value={values.propertyId}
                                                placeholder={translations.googleAnalyticsConfigurations!.googleAnalyticsPropertyIDPlaceholder}
                                                onChange={handleChange}
                                                onKeyDown={() => setFieldTouched('propertyId')}
                                                error={
                                                    (errors.propertyId && touched.propertyId) ||
                                                    false
                                                }
                                                helperText={<ErrorMessage name='propertyId' />}
                                            />
                                        </FormControl>
                                    </Container>
                                    <Container>
                                        <FormControl>
                                            <label htmlFor='audience'>
                                                {translations.googleAnalyticsConfigurations!.googleAnalyticsAudienceLabel}
                                            </label>
                                            <TextField
                                                name='audience'
                                                size='small'
                                                variant='outlined'
                                                value={values.audience}
                                                placeholder={translations.googleAnalyticsConfigurations!.googleAnalyticsAudiencePlaceholder}
                                                onChange={handleChange}
                                                error={
                                                    (errors.audience && touched.audience) ||
                                                    false
                                                }
                                                helperText={<ErrorMessage name='audience' />}
                                            />
                                        </FormControl>
                                        <FormControl>
                                            <label htmlFor='siteSearchEvent'>
                                                {translations.googleAnalyticsConfigurations!.googleAnalyticsCustomSiteSearchEventLabel}
                                            </label>
                                            <TextField
                                                name='siteSearchEvent'
                                                size='small'
                                                variant='outlined'
                                                value={values.siteSearchEvent}
                                                placeholder={translations.googleAnalyticsConfigurations!.googleAnalyticsCustomSiteSearchEventPlaceholder}
                                                onChange={handleChange}
                                                error={
                                                    (errors.siteSearchEvent && touched.siteSearchEvent) ||
                                                    false
                                                }
                                                helperText={<ErrorMessage name='siteSearchEvent' />}
                                            />
                                        </FormControl>
                                    </Container>
                                </FormControlWrapper>
                            </Box>

                        </DialogContainerBox>
                        {/* Dialog Action */}
                        <Box data-dialog="action">
                            <Button
                                disabled={isSaving}
                                variant="outlined"
                                onClick={() => {
                                    appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
                                    if (!formState.edited) {
                                        appDispatch(toggleSingleConfigurationIsLoadingStateAction(true));
                                    }
                                }}
                                data-automationtestid='form-discardbutton'
                            >
                                {translations.googleAnalyticsConfigurations!.formDiscardButtonLabel}
                            </Button>
                            <SubmitButton
                                isSaving={isSaving}
                                data-automationtestid='form-savebutton'
                            >
                                {translations.googleAnalyticsConfigurations!.formSaveButtonLabel}
                            </SubmitButton>
                        </Box>

                    </>
                );
            }}
        </DialogForm>
    );
};

export default ManualConfigurationForm;
