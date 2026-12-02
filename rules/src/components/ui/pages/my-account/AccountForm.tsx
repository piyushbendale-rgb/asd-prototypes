import { User } from '@/models/User';
import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import { Timezone } from '@/enums/timezones';
import { setFormAction } from '@/store/users/action';
import { openSnackbarAction } from '@/store/snackbar/action';
import PageForm from '@/components/ui/common/page-form/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import TextField from '@/components/ui/common/elements/input/TextField';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { useTranslation, useAppDispatch, useAppSelector, RootState } from '@/store';
import { validationSchema } from '@/components/ui/pages/my-account/validation-schema';
import { getMyAccountUserAction, updateMyAccountUserAction } from '@/store/users/my-account-user-action';
import { FormControl, FlexBox, FormContainer, } from '@/components/ui/pages/my-account/styles/AccountForm.style';

//TODO: if property grows then use Omit and exclude ununsed props.
type FormData = Pick<User, 'firstName' | 'lastName' | 'email' | 'phoneNumber' | 'timezoneIdentifier'>;

const AccountForm: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const { formState, myAccountUser } = useAppSelector((state: RootState) => state.usersState);

    //EA has view only scope for this page. Edit should not be allowed.
    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            const updatedUser = {
                ...myAccountUser!,
                ...formData,
            };
            await appDispatch(updateMyAccountUserAction(updatedUser));
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(openSnackbarAction('error', errorStringSet));
            await appDispatch(getMyAccountUserAction());
        } finally {
            setIsSaving(false);
        }
    };

    const initialValues: FormData = {
        firstName: myAccountUser?.firstName || '',
        lastName: myAccountUser?.lastName || '',
        email: myAccountUser?.email || '',
        phoneNumber: myAccountUser?.phoneNumber || '',
        timezoneIdentifier: myAccountUser?.timezoneIdentifier || null, //TODO: Check later which can be default identifier or may be browser based.
    };

    return (
        <PageForm
            enableReinitialize
            initialValues={initialValues}
            validationSchema={validationSchema(translations)}
            onSubmit={handleSubmit}

            formEdited={(isChangeTracked) => {
                appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => {
                appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                formState?.discardDialogConfirmationResolver?.(false);
            }}
            DiscardConfirmationConfirmAction={() => {
                appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                formState?.discardDialogConfirmationResolver?.(true);
                appDispatch(setFormAction({ type: 'FORM_RESETED' }));
            }}
            DiscardConfirmationTitle={translations.myAccount!.discardChangesDialogTitle}
            DiscardConfirmationText={translations.myAccount!.discardChangesDialogConfirmationText}
            DiscardConfirmationAgreeText={translations.myAccount!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.myAccount!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, handleChange, setFieldTouched, setFieldValue }) => {
                return (
                    <>
                        {/* TODO: Save Bar is disabled for now can be implemented in future */}
                        <FormActionSavebar
                            discardButtonLabel={translations.myAccount!.createFormDiscardChangesButtonLabel}
                            submitButtonLabel={translations.myAccount!.createFormSaveChangesButtonLabel}
                            message={translations.myAccount!.createFormActionSnackbarMessage}
                            onDiscard={() => { appDispatch(setFormAction({ type: 'OPEN_DISCARD_DIALOG' })); }}
                            isSaving={isSaving}
                            open={formState.edited}
                        />
                        <FormContainer>
                            <FlexBox>
                                <FormControl>
                                    <label htmlFor='firstName'>
                                        {translations.myAccount!.myAccountFirstNameLabel}
                                    </label>
                                    <TextField
                                        fullWidth
                                        size='small'
                                        id='firstName'
                                        autoFocus={true}
                                        name='firstName'
                                        variant='outlined'
                                        value={values.firstName}
                                        onChange={handleChange}
                                        onKeyDown={() => setFieldTouched('firstName')}
                                        placeholder={translations.myAccount!.myAccountFirstNamePlaceholder}
                                        error={(errors.firstName && touched.firstName) || false}
                                        helperText={<ErrorMessage name='firstName' />}
                                    />
                                </FormControl>
                                <FormControl>
                                    <label htmlFor='lastName'>
                                        {translations.myAccount!.myAccountLastNameLabel}
                                    </label>
                                    <TextField
                                        fullWidth
                                        size='small'
                                        id='lastName'
                                        name='lastName'
                                        variant='outlined'
                                        value={values.lastName}
                                        onChange={handleChange}
                                        onKeyDown={() => setFieldTouched('lastName')}
                                        placeholder={translations.myAccount!.myAccountLastNamePlaceholder}
                                        error={(errors.lastName && touched.lastName) || false}
                                        helperText={<ErrorMessage name='lastName' />}
                                    />
                                </FormControl>
                            </FlexBox>
                            <FormControl>
                                <label htmlFor='email'>
                                    {translations.myAccount!.myAccountEmailLabel}
                                </label>
                                <TextField
                                    fullWidth
                                    disabled
                                    id='email'
                                    size='small'
                                    name='email'
                                    variant='outlined'
                                    value={values.email}
                                    onChange={handleChange}
                                    onKeyDown={() => setFieldTouched('email')}
                                    placeholder={translations.myAccount!.myAccountEmailPlaceholder}
                                    error={(errors.email && touched.email) || false}
                                    helperText={<ErrorMessage name='email' />}
                                />
                            </FormControl>
                            <FlexBox>
                                <FormControl>
                                    <label htmlFor='phoneNumber'>
                                        {translations.myAccount!.myAccountPhoneNumberLabel}
                                    </label>
                                    <TextField
                                        fullWidth
                                        size='small'
                                        id='phoneNumber'
                                        inputProps={{
                                            inputMode: 'numeric',
                                            pattern: '[0-9]*',
                                        }}
                                        name='phoneNumber'
                                        variant='outlined'
                                        onChange={(e) => {
                                            e.target.value = e.target.value.replace(/\D/g, '');
                                            handleChange(e);
                                        }}
                                        value={values.phoneNumber}
                                        onKeyDown={() => setFieldTouched('phoneNumber')}
                                        placeholder={translations.myAccount!.myAccountPhoneNumberPlaceholder}
                                        error={(errors.phoneNumber && touched.phoneNumber) || false}
                                        helperText={<ErrorMessage name='phoneNumber' />}
                                    />
                                </FormControl>
                                <FormControl>
                                    <label htmlFor='timezoneIdentifier'>
                                        {translations.myAccount!.myAccountTimeZoneLabel}
                                    </label>
                                    <Autocomplete
                                        id='timeZone'
                                        options={Object.values(Timezone).map((timeZone) => ({
                                            id: timeZone,
                                            label: translations.timeZones?.[timeZone] ?? timeZone, // use translation
                                        }))}

                                        value={
                                            values.timezoneIdentifier ? {
                                                id: values.timezoneIdentifier,
                                                label: translations.timeZones?.[values.timezoneIdentifier] ?? values.timezoneIdentifier,
                                            }
                                                : null
                                        }
                                        onChange={async (_, value) => {
                                            const timeZoneValue = value as { label: string; id: string } | null;
                                            await setFieldValue('timezoneIdentifier', timeZoneValue?.id ?? '');
                                            if (!timeZoneValue) {
                                                setFieldTouched('timezoneIdentifier', true);
                                            }
                                        }}
                                        isOptionEqualToValue={(option, value) => option.id === value.id}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                size="small"
                                                fullWidth
                                                name="timezoneIdentifier"
                                                variant="outlined"
                                                value={values.timezoneIdentifier}
                                                error={touched.timezoneIdentifier && Boolean(errors?.timezoneIdentifier ?? false)}
                                                placeholder={translations.myAccount!.myAccountTimeZonePlaceholder}
                                                helperText={<ErrorMessage name="timezoneIdentifier" />}
                                            />
                                        )}
                                    />
                                </FormControl>
                            </FlexBox>
                        </FormContainer>
                    </>
                );
            }}
        </PageForm >
    );
};

export default AccountForm;
