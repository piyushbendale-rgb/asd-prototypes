import delay from 'lodash/delay';
import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import { InternalIps } from '@/models/InternalIps';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import FormDescriptionBlock from '@/components/ui/common/form-description-block/Index';
import { validationSchema } from '@/components/ui/pages/internal-ips/validation-schema';
import { setFormAction, createInternalIPsAction, getInternalIPsAction, updateInternalIPsAction } from '@/store/internal-ips/action';
import { FormControl, IpFormatExampleBox, Container, Title, Example, IpAdressFormDescription } from '@/components/ui/pages/internal-ips/styles/InternalIPsForm.style';

type FormData = Omit<InternalIps, 'id'>;

const InternalIPsForm: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { currentInternalIP, formState } = useAppSelector((state: RootState) => state.internalIPsState);
    const handleCloseForm = () => {
        delay(() => appDispatch(setFormAction({ type: 'CLOSE_FORM' })), 500);
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            const payload = {
                start: formData.start.trim(),
                end: formData.end?.trim() || '',
                description: formData.description?.trim() || '',
            };

            if (formState.formType === 'create') {
                await appDispatch(createInternalIPsAction(payload));
            } else if (formState.formType === 'edit') {
                currentInternalIP &&
                    await appDispatch(
                        updateInternalIPsAction(currentInternalIP?.id ?? '', payload)
                    );
            }
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(getInternalIPsAction());
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    let initialValues: FormData = {
        start: '',
        end: '',
        description: ''
    };

    if (formState.formType === 'edit') {
        initialValues = {
            start: currentInternalIP?.start ?? '',
            end: currentInternalIP?.end ?? '',
            description: currentInternalIP?.description ?? ''
        };
    }

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={validationSchema(translations)}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.internalIPs!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.internalIPs!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.internalIPs!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.internalIPs!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, handleChange, setFieldTouched, setFieldValue }) => (
                <>
                    {/* Dialog Action */}
                    <Box data-dialog="body">
                        <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                        {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}

                        <Box>
                            <IpFormatExampleBox>
                                <Box>
                                    <IpAdressFormDescription>
                                        <FormDescriptionBlock
                                            title={translations.internalIPs!.createFormInfoTitle}
                                            subTitle={translations.internalIPs!.createFormInfoSubTitle}
                                        />
                                    </IpAdressFormDescription>
                                    <Box component={'pre'}>
                                        <Box display="flex" >
                                            <Title> {translations.internalIPs!.singleIPAdressTitle} </Title>
                                            <Example> {translations.internalIPs!.singleIPAdressExample} </Example>
                                        </Box>

                                        <Box display="flex">
                                            <Title> {translations.internalIPs!.singleCIDRAdressTitle} </Title>
                                            <Example> {translations.internalIPs!.singleCIDRAdressExample} </Example>
                                        </Box>

                                        <Box display="flex">
                                            <Title> {translations.internalIPs!.CIDRrangeTitle} </Title>
                                            <Example> {translations.internalIPs!.CIDRrangeExample} </Example>
                                        </Box>

                                        <Box display="flex">
                                            <Title> {translations.internalIPs!.IPrangeTitle} </Title>
                                            <Example> {translations.internalIPs!.IPrangeExample} </Example>
                                        </Box>
                                    </Box>
                                </Box>
                            </IpFormatExampleBox>
                        </Box>

                        <Box>
                            <Container>
                                <FormControl>
                                    <label htmlFor="start">
                                        {translations.internalIPs!.createFormStartLabel}
                                    </label>
                                    <TextField
                                        id="start"
                                        name="start"
                                        size="small"
                                        value={values.start}
                                        onChange={handleChange}
                                        onBlur={(e) => {
                                            setFieldTouched('start', true);
                                            setFieldValue('start', e.target.value.trim().replace(/%.+$/, ''));
                                        }}
                                        onKeyDown={() => setFieldTouched('start')}
                                        placeholder={translations.internalIPs!.createFormStartPlaceholder}
                                        fullWidth
                                        variant="outlined"
                                        error={(errors.start && touched.start) || false}
                                        helperText={<ErrorMessage name="start" />}
                                    />
                                </FormControl>
                                <FormControl>
                                    <label htmlFor="end">
                                        {translations.internalIPs!.createFormEndLabel}
                                    </label>
                                    <TextField
                                        id="end"
                                        name="end"
                                        size="small"
                                        value={values.end}
                                        onChange={handleChange}
                                        onBlur={(e) => {
                                            setFieldTouched('end', true);
                                            setFieldValue('end', e.target.value.trim().replace(/%.+$/, ''));
                                        }}
                                        onKeyDown={() => setFieldTouched('end')}
                                        placeholder={translations.internalIPs!.createFormEndPlaceholder}
                                        fullWidth
                                        variant="outlined"
                                        error={(errors.end && touched.end) || false}
                                        helperText={<ErrorMessage name="end" />}
                                    />
                                </FormControl>
                            </Container>
                            <FormControl>
                                <label htmlFor="description">
                                    {translations.internalIPs!.createFormDescriptionLabel}
                                </label>
                                <TextField
                                    id="description"
                                    name="description"
                                    size="small"
                                    value={values.description}
                                    onChange={handleChange}
                                    onKeyDown={() => setFieldTouched('description')}
                                    placeholder={translations.internalIPs!.createFormDescriptionPlaceholder}
                                    fullWidth
                                    variant="outlined"
                                    error={(errors.description && touched.description) || false}
                                    helperText={<ErrorMessage name="description" />}
                                />
                            </FormControl>
                        </Box>
                    </Box>

                    <Box data-dialog="action">
                        <Button
                            disabled={isSaving}
                            variant="outlined"
                            onClick={() => {
                                appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
                            }}
                            data-automationtestid='form-discardbutton'
                        >
                            {translations.internalIPs!.createFormDiscardChangesButtonLabel}
                        </Button>
                        <SubmitButton
                            isSaving={isSaving}
                            data-automationtestid='form-savebutton'
                        >
                            <Box>
                                {formState.formType === 'create'
                                    ? translations.internalIPs?.createFormSaveInternalIpButtonLabel
                                    : translations.internalIPs?.createFormEditInternalIpButtonLabel
                                }
                            </Box>
                        </SubmitButton>
                    </Box>
                </>
            )}
        </DialogForm>
    );
};

export default InternalIPsForm;
