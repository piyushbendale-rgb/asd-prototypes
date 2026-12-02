import delay from 'lodash/delay';
import React, { useState } from 'react';
import { Timezone } from '@/enums/timezones';
import { UserRole } from '@/enums/user-roles';
import { UserManagement } from '@/models/User';
import { ErrorMessage, FormikHelpers } from 'formik';
import Note from '@/components/ui/common/note/Index';
import { signupRequestAction } from '@/store/auth/action';
import Box from '@/components/ui/common/elements/layout/Box';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { validationSchema } from '@/components/ui/pages/user-management/validation-schema';
import { createSiteUserAction, updateSiteUserAction, setSiteUserFormAction, getSiteUsersAction } from '@/store/users/action';
import { FieldBoxLabel, FormControl, Container, Title, Label, FormWrapper, CheckBoxItems, CheckBoxItem } from '@/components/ui/pages/user-management/styles/UserManagementForm.style';

const UserManagementForm: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { formState, currentUserManagementUser } = useAppSelector(
        (state: RootState) => state.usersState
    );
    const handleCloseForm = () => {
        delay(() => appDispatch(setSiteUserFormAction({ type: 'CLOSE_FORM' })), 500);
    };

    const handleSubmit = async (values: UserManagement) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            if (formState.formType === 'create') {
                await appDispatch(createSiteUserAction({
                    email: values.email,
                    firstName: values.firstName,
                    lastName: values.lastName,
                    timezoneIdentifier: values.timezoneIdentifier,
                    roles: values.roles || [],
                }));

            } else if (currentUserManagementUser?.id) {
                await appDispatch(updateSiteUserAction(currentUserManagementUser.id, {
                    email: values.email,
                    firstName: values.firstName,
                    lastName: values.lastName,
                    timezoneIdentifier: values.timezoneIdentifier,
                    roles: values.roles || [],
                }));
            }
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(getSiteUsersAction());
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    let initialValues: UserManagement = {
        firstName: '',
        lastName: '',
        email: '',
        roles: [UserRole.ROLE_MASTER],
        timezoneIdentifier: formState.formType === 'create'
            ? (Intl.DateTimeFormat().resolvedOptions().timeZone as Timezone) || null
            : null,
    };

    if (formState.formType === 'edit' && currentUserManagementUser) {
        const editRoles: UserRole[] = Array.from(
            new Set([
                ...(currentUserManagementUser.roles ?? []),
                UserRole.ROLE_MASTER,
            ])
        );
        initialValues = {
            firstName: currentUserManagementUser.firstName || '',
            lastName: currentUserManagementUser.lastName || '',
            email: currentUserManagementUser.email || '',
            roles: editRoles,
            timezoneIdentifier: currentUserManagementUser.timezoneIdentifier || null,
        };
    }

    const handleRoleChange = (e: React.ChangeEvent<HTMLInputElement>, role: UserRole, currentRoles: UserRole[] | undefined, setFieldValue: FormikHelpers<any>['setFieldValue']) => {
        const roles = currentRoles ?? [];

        if (role === UserRole.ROLE_BILLING) {
            if (e.target.checked) {
                const updated = new Set([...roles, UserRole.ROLE_BILLING, UserRole.ROLE_ANALYST]);
                setFieldValue('roles', Array.from(updated));
            } else {
                setFieldValue('roles', roles.filter((r) => r !== UserRole.ROLE_BILLING));
            }
        } else {
            setFieldValue(
                'roles',
                e.target.checked
                    ? [...roles, role]
                    : roles.filter((r) => r !== role)
            );
        }
    };

    const handleResendInviteLink = async () => {
        try {
            setIsResending(true);
            setDialogErrors([]);
            await appDispatch(signupRequestAction(currentUserManagementUser?.email ?? '', translations.userManagement!.resendInviteLinkSnackbarSuccessLabel));
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            setDialogErrors(errorStringSet);
        } finally {
            setIsResending(false);
        }
    };

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations, formState.formType)}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setSiteUserFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setSiteUserFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.userManagement!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.userManagement!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.userManagement!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.userManagement!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, handleChange, setFieldTouched, setFieldValue }) => (
                <>
                    {/* Dialog Action */}
                    <Box data-dialog="body">
                        <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                        {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                        <Box>
                            <FormControl>
                                <Title>
                                    {translations.userManagement!.createFormQueryLabel}
                                </Title>

                                <label htmlFor="email">
                                    <Label>
                                        {translations.userManagement!.formEmailFieldLabel}
                                    </Label>
                                </label>
                                <TextField
                                    id="email"
                                    name="email"
                                    size="small"
                                    value={values.email}
                                    onChange={handleChange}
                                    onKeyDown={() => setFieldTouched('email')}
                                    placeholder={translations.userManagement!.formEmailFieldPlaceholder}
                                    fullWidth
                                    variant="outlined"
                                    disabled={formState.formType === 'edit'}
                                    error={
                                        (errors.email && touched.email) ||
                                        false
                                    }
                                    helperText={<ErrorMessage name="email" />}
                                    data-automationtestid='user-form-email-textfield'
                                />
                            </FormControl>
                            <Container>
                                <FormWrapper>
                                    <label htmlFor="firstName">
                                        <Label>
                                            {translations.userManagement!.formFirstNameFieldLabel}
                                        </Label>
                                    </label>
                                    <TextField
                                        id="firstName"
                                        name="firstName"
                                        size="small"
                                        value={values.firstName}
                                        onChange={handleChange}
                                        onKeyDown={() => setFieldTouched('firstName')}
                                        placeholder={translations.userManagement!.formFirstNameFieldPlaceholder}
                                        fullWidth
                                        variant="outlined"
                                        disabled={formState.formType === 'edit'}
                                        error={
                                            (errors.firstName && touched.firstName) ||
                                            false
                                        }
                                        helperText={<ErrorMessage name="firstName" />}
                                        data-automationtestid='user-form-firstName-textfield'
                                    />
                                </FormWrapper>

                                <FormWrapper>
                                    <label htmlFor="lastName">
                                        <Label>
                                            {translations.userManagement!.formLastNameFieldLabel}
                                        </Label>
                                    </label>
                                    <TextField
                                        id="lastName"
                                        name="lastName"
                                        size="small"
                                        value={values.lastName}
                                        onChange={handleChange}
                                        onKeyDown={() => setFieldTouched('lastName')}
                                        placeholder={translations.userManagement!.formLastNameFieldPlaceholder}
                                        fullWidth
                                        variant="outlined"
                                        disabled={formState.formType === 'edit'}
                                        error={
                                            (errors.lastName && touched.lastName) ||
                                            false
                                        }
                                        helperText={<ErrorMessage name="lastName" />}
                                        data-automationtestid='user-form-lastName-textfield'
                                    />
                                </FormWrapper>
                            </Container>

                            <FormControl>
                                <label htmlFor="timezoneIdentifier">
                                    <Label>
                                        {translations.userManagement!.formTimezoneFieldLabel}
                                    </Label>
                                </label>
                                <Autocomplete
                                    id='timeZone'
                                    disabled={formState.formType === 'edit'}
                                    options={Object.values(Timezone).map((timeZone) => ({
                                        id: timeZone,
                                        label: translations.timeZones?.[timeZone] ?? timeZone,
                                    }))}

                                    value={
                                        values.timezoneIdentifier ? {
                                            id: values.timezoneIdentifier,
                                            label: translations.timeZones?.[values.timezoneIdentifier as Timezone] ?? values.timezoneIdentifier,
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
                                            placeholder={translations.userManagement!.formTimezoneFieldPlaceholder}
                                            helperText={<ErrorMessage name="timezoneIdentifier" />}
                                        />
                                    )}
                                />
                            </FormControl>

                            <FormControl>
                                <Title>
                                    {translations.userManagement!.formAssignAccessLevelsLabel}
                                </Title>

                                <CheckBoxItems>
                                    <CheckBoxItem shadow checked={values.roles?.includes(UserRole.ROLE_BILLING)}>
                                        <Checkbox
                                            id='billing-user-management'
                                            checked={values.roles?.includes(UserRole.ROLE_BILLING)}
                                            onChange={(e) =>
                                                handleRoleChange(e, UserRole.ROLE_BILLING, values.roles, setFieldValue)
                                            }
                                        />
                                        <FieldBoxLabel>{translations.userManagement!.formAssignAccessLevelsBillingAndUserManagement}</FieldBoxLabel>
                                    </CheckBoxItem>
                                    <CheckBoxItem shadow checked={values.roles?.includes(UserRole.ROLE_ANALYST)} disabled={values.roles?.includes(UserRole.ROLE_BILLING)}>
                                        <Checkbox
                                            id='analyst'
                                            checked={values.roles?.includes(UserRole.ROLE_ANALYST)}
                                            disabled={values.roles?.includes(UserRole.ROLE_BILLING)}
                                            onChange={(e) =>
                                                handleRoleChange(e, UserRole.ROLE_ANALYST, values.roles, setFieldValue)
                                            }
                                        />
                                        <FieldBoxLabel>{translations.userManagement!.formAssignAccessLevelsAnalyst}</FieldBoxLabel>
                                    </CheckBoxItem>
                                </CheckBoxItems>

                                <Checkbox
                                    id="master-hidden"
                                    checked={true}
                                    onChange={() => { }}
                                    style={{ display: 'none' }}
                                />

                                {
                                    formState.formType === 'create' &&
                                    <Note>
                                        <Typography>
                                            {translations.userManagement!.createFormTip}
                                        </Typography>
                                    </Note>
                                }
                            </FormControl>
                        </Box>
                    </Box>
                    {/* Dialog Action */}

                    <Box data-dialog="action">
                        {
                            formState.formType === 'edit'
                            && currentUserManagementUser?.invitationAcceptedAt === null
                            && <SubmitButton
                                isSaving={isResending}
                                data-automationtestid='form-resend-link'
                                style={{ marginRight: 'auto' }}
                                onClick={handleResendInviteLink}

                            >
                                <Box>
                                    {translations.userManagement!.resendInviteLinkButtonLabel}
                                </Box>
                            </SubmitButton>
                        }

                        <Button
                            disabled={isSaving}
                            variant="outlined"
                            onClick={() => {
                                appDispatch(setSiteUserFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
                            }}
                            data-automationtestid='form-discardbutton'
                        >
                            {translations.userManagement!.createFormDiscardChangesButtonLabel}
                        </Button>
                        <SubmitButton
                            isSaving={isSaving}
                            data-automationtestid='form-savebutton'
                        >
                            <Box>
                                {formState.formType === 'create'
                                    ? translations.userManagement!.createFormSendInviteLinkButtonLabel
                                    : translations.userManagement!.createFormEditMatchButtonLabel}
                            </Box>
                        </SubmitButton>
                    </Box>
                </>
            )}
        </DialogForm>
    );
};

export default UserManagementForm;
