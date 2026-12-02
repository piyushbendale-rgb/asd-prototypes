import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import { FormControl } from '@mui/material';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import ImplementationType from '@/enums/implementation-type';
import PageForm from '@/components/ui/common/page-form/Index';
import { JsonMaxLineLength } from '@/enums/json-max-line-length';
import { SearchConfiguration } from '@/models/SearchConfigurations';
import SearchConfigurationName from '@/enums/search-configuration-name';
import SearchConfigurationType from '@/enums/search-configuration-type';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { Container } from '@/components/ui/pages/website-settings/site-information/styles/DevNotes.styles';
import { JsonMaxLineLengthLabel } from '@/components/ui/pages/website-settings/site-information/constants';
import { RootState, useAppDispatch, useAppSelector, useFeeds, useSearchConfigurations, useTranslation } from '@/store';
import { AutoCompleteWithChip, Chip, TabContentBox } from '@/components/ui/pages/website-settings/site-information/styles/WebsiteInfo.style';
import { createOrUpdateMultipleSearchConfigurationsAction, getSearchConfigurationsAction, setFormAction } from '@/store/search-configurations/action';

type ImplementationOption = {
    id: string;
    label: string;
};

type FormData = Omit<SearchConfiguration, 'id' | 'name' | 'type' | 'feedId' | 'value'> & {
    value: ImplementationOption[];
    jsonMaxLineLength: JsonMaxLineLength | string;
};

const Implementation = () => {
    const appDispatch = useAppDispatch();
    const firstFeed = useFeeds().firstFeed;
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const { envConfig } = useAppSelector((state: RootState) => state.appConfigState);
    const { currentUser } = useAppSelector((state: RootState) => state.usersState);
    const { searchConfigurations, formState } = useSearchConfigurations();
    const implementationType = searchConfigurations?.[SearchConfigurationName.IMPLEMENTATION_TYPE];
    const jsonMaxLineLength = searchConfigurations?.[SearchConfigurationName.JSON_MAX_LINE_LENGTH];

    const formatImplementationType = (implementationType: string | null = null) => {
        try {
            if (!implementationType) {
                return [{ id: ImplementationType.NOT_INTEGRATED, label: ImplementationType.NOT_INTEGRATED }];
            }
            return JSON.parse(implementationType)
                .filter(Boolean)
                .map((val: string) => ({ id: val, label: val }));
        }
        catch (error) {
            return implementationType?.split(',')
                .filter(Boolean)
                .map((val: string) => ({ id: val, label: val }));
        }
    };

    const initialValues: FormData = {
        value: formatImplementationType(implementationType?.value),
        jsonMaxLineLength: jsonMaxLineLength?.value ?? JsonMaxLineLength.DEFAULT_2_MB
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            const configurations: Array<SearchConfiguration> = [
                {
                    name: SearchConfigurationName.IMPLEMENTATION_TYPE,
                    value: JSON.stringify(formData.value.map(item => item.label)),
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed.id ?? 0
                },
                {
                    name: SearchConfigurationName.JSON_MAX_LINE_LENGTH,
                    value: formData.jsonMaxLineLength,
                    type: SearchConfigurationType.INDEX,
                    feedId: firstFeed.id ?? 0
                }
            ];
            await appDispatch(createOrUpdateMultipleSearchConfigurationsAction(configurations, translations.implementation!.implementationEditFormSnackbarSuccessLabel));
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
        } catch (error) {
            await appDispatch(getSearchConfigurationsAction());
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <>
            <TabContentBox>
                <Box>
                    <Typography data-automationtestid='content-title'>
                        {translations.implementation!.implementationSectionTitle}
                    </Typography>
                    <Typography data-automationtestid='content-subtitle'>
                        {translations.implementation!.implementationSectionSubTitle}
                    </Typography>
                </Box>
            </TabContentBox>

            <PageForm
                enableReinitialize
                initialValues={initialValues}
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
                DiscardConfirmationTitle={translations.implementation!.discardChangesDialogTitle}
                DiscardConfirmationText={translations.implementation!.discardChangesDialogConfirmationText}
                DiscardConfirmationAgreeText={translations.implementation!.discardChangesDialogAgreeButtonText}
                DiscardConfirmationDisagreeText={translations.implementation!.discardChangesDialogDisagreeButtonText}
            >
                {({ errors, values, touched, setFieldValue, setFieldTouched, handleChange }) => {
                    return (
                        <>
                            <FormActionSavebar
                                discardButtonLabel={translations.siteInformation!.createFormDiscardChangesButtonLabel}
                                submitButtonLabel={translations.siteInformation!.createFormSaveChangesButtonLabel}
                                message={translations.siteInformation!.createFormActionSnackbarMessage}
                                onDiscard={() => { appDispatch(setFormAction({ type: 'OPEN_DISCARD_DIALOG' })); }}
                                isSaving={isSaving}
                                open={formState.edited}
                            />

                            <Container>
                                <FormControl>
                                    <label htmlFor={'value'}>
                                        {translations.implementation!.implementationFormLabelText}
                                    </label>
                                    <AutoCompleteWithChip
                                        multiple
                                        size="small"
                                        disableCloseOnSelect
                                        options={Object.entries(ImplementationType).map(([key, value]) => ({
                                            id: key,
                                            label: value,
                                        }))}
                                        value={values.value}
                                        isOptionEqualToValue={(option, value) => option.label === value.label}
                                        onChange={async (_event, newValue) => {
                                            let updatedValues: ImplementationOption[] = (newValue ?? []) as ImplementationOption[];

                                            if (updatedValues.length && updatedValues[updatedValues.length - 1].label === ImplementationType.NOT_INTEGRATED) {
                                                updatedValues = [updatedValues[updatedValues.length - 1]];
                                            }
                                            else {
                                                updatedValues = updatedValues.filter(opt => opt.label !== ImplementationType.NOT_INTEGRATED);
                                            }

                                            await setFieldValue('value', updatedValues);
                                            if (!updatedValues.length) {
                                                setFieldTouched('value', true);
                                            }
                                        }}
                                        renderTags={(selected, getTagProps) =>
                                            selected.map((option, index) => {
                                                const { key: _key, ...tagProps } = getTagProps({ index });
                                                return (
                                                    <Chip
                                                        key={option.id}
                                                        label={option.label}
                                                        {...tagProps}
                                                        deleteIcon={<Icons.Close />}
                                                    />
                                                );
                                            })
                                        }
                                        renderOption={(props, option, { selected }) => (
                                            <li {...props}>
                                                <Checkbox
                                                    style={{ marginRight: 8 }}
                                                    checked={selected}
                                                />
                                                {option.label}
                                            </li>
                                        )}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                fullWidth
                                                name="value"
                                                variant="outlined"
                                                placeholder={translations.implementation!.implementationFormPlaceholderText}
                                                error={touched.value && Boolean(errors.value)}
                                                helperText={<ErrorMessage name="value" />}
                                            />
                                        )}
                                    />
                                </FormControl>
                                {envConfig?.SITE_ROOT_ADMINS?.split(',').includes(currentUser?.email ?? '')
                                    && <FormControl>
                                        <label htmlFor={'jsonMaxLineLength'}>
                                            {translations.implementation!.jsonMaxLineLengthLabel}
                                        </label>
                                        <StandardSelect
                                            name='jsonMaxLineLength'
                                            size='small'
                                            fullWidth
                                            variant='outlined'
                                            value={values.jsonMaxLineLength}
                                            placeholder={translations.implementation!.jsonMaxLineLengthPlaceholder}
                                            error={touched.jsonMaxLineLength && Boolean(errors?.jsonMaxLineLength ?? false)}
                                            onChange={handleChange}
                                            helperText={<ErrorMessage name={'jsonMaxLineLength'} />}
                                        >
                                            {Object.values(JsonMaxLineLength)
                                                .map(value => (
                                                    <MenuItem key={value} value={value}>
                                                        {JsonMaxLineLengthLabel[value]}
                                                    </MenuItem>
                                                ))}
                                        </StandardSelect>
                                    </FormControl>
                                }
                            </Container>
                        </>
                    );
                }}
            </PageForm>
        </>
    );
};

export default Implementation;
