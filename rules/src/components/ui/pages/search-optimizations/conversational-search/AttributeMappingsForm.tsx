import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import PageForm from '@/components/ui/common/page-form/Index';
import { SearchConfiguration } from '@/models/SearchConfigurations';
import { setFormAction } from '@/store/conversational-search/action';
import SearchConfigurationType from '@/enums/search-configuration-type';
import SearchConfigurationName from '@/enums/search-configuration-name';
import TextField from '@/components/ui/common/elements/input/TextField';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { createOrUpdateMultipleSearchConfigurationsAction } from '@/store/search-configurations/action';
import { useTranslation, useAppDispatch, useAppSelector, RootState, useFeeds, useSearchConfigurations, useFields } from '@/store';
import { Container, AutoCompleteWithChip, Chip, FormControl } from '@/components/ui/pages/search-optimizations/conversational-search/styles/AttributeMappingsForm.style';

export type FormData = {
    productType: string;
    excludedAttributes: Array<string>;
};

const AttributeMappingsForm: React.FC = () => {
    const appDispatch = useAppDispatch();
    const firstFeed = useFeeds().firstFeed;
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const { fields, fieldMapByKeyId } = useFields();
    const { searchConfigurations } = useSearchConfigurations();
    const { formState } = useAppSelector((state: RootState) => state.conversationalSearchState);

    const productType = searchConfigurations?.[SearchConfigurationName.CONVERSATIONAL_SEARCH_PRODUCT_TYPE];
    const excludedAttributes = searchConfigurations?.[SearchConfigurationName.CONVERSATIONAL_SEARCH_EXCLUDED_ATTRIBUTES];

    const options = fields.filter(f => fieldMapByKeyId[f].displayed)
        .map(f => ({
            label: `${fieldMapByKeyId[f].displayName} (${fieldMapByKeyId[f].name})`,
            id: fieldMapByKeyId[f].key
        }));

    const initialValues: FormData = {
        productType: productType?.value ?? '',
        excludedAttributes: excludedAttributes?.value ? JSON.parse(excludedAttributes.value) : []
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            const configurations: Array<SearchConfiguration> = [
                {
                    name: SearchConfigurationName.CONVERSATIONAL_SEARCH_PRODUCT_TYPE,
                    value: formData.productType,
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed?.id ?? 0
                },
                {
                    name: SearchConfigurationName.CONVERSATIONAL_SEARCH_EXCLUDED_ATTRIBUTES,
                    value: JSON.stringify(formData.excludedAttributes),
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed?.id ?? 0
                }
            ];
            await appDispatch(createOrUpdateMultipleSearchConfigurationsAction(configurations));
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
        } catch (error) {
        } finally {
            setIsSaving(false);
        }
    };

    return (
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
            DiscardConfirmationTitle={translations.conversationalSearch!.discardAttributeChangesDialogTitle}
            DiscardConfirmationText={translations.conversationalSearch!.discardChangesDialogConfirmationText}
            DiscardConfirmationAgreeText={translations.conversationalSearch!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.conversationalSearch!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, setFieldValue, setFieldTouched }) => {
                return (
                    <>
                        <FormActionSavebar
                            discardButtonLabel={translations.conversationalSearch!.createFormDiscardChangesButtonLabel}
                            submitButtonLabel={translations.conversationalSearch!.createFormSaveChangesButtonLabel}
                            message={translations.conversationalSearch!.createFormActionSnackbarMessage}
                            onDiscard={() => { appDispatch(setFormAction({ type: 'OPEN_DISCARD_DIALOG' })); }}
                            isSaving={isSaving}
                            open={formState.edited}
                        />
                        <Container>
                            <FormControl>
                                <label htmlFor='productType'>
                                    {translations.conversationalSearch!.attributeMappingProductTypeLabel}
                                    <Tooltip
                                        placement='right'
                                        title={translations.conversationalSearch!.attributeMappingProductTypeTooltip}
                                    >
                                        <Icons.InfoOutlined sx={{ fontSize: '16px' }} />
                                    </Tooltip>
                                </label>
                                <Autocomplete
                                    options={options}
                                    value={options.find(opt => opt.id === values.productType) ?? null}
                                    onChange={async (_event, newValue) => {
                                        const fieldValue = newValue as { label: string; id: string } | null;
                                        await setFieldValue('productType', fieldValue?.id ?? '');
                                    }}
                                    isOptionEqualToValue={(option, value) => option.label === value.label && option.id === value.id}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            fullWidth
                                            name='productType'
                                            size='small'
                                            variant='outlined'
                                            error={touched.productType && Boolean(errors?.productType ?? false)}
                                            placeholder={translations.conversationalSearch!.attributeMappingProductTypePlaceholder}
                                            helperText={<ErrorMessage name={'productType'} />}
                                        />
                                    )}
                                />
                            </FormControl>
                            <FormControl>
                                <label htmlFor='excludedAttributes'>
                                    {translations.conversationalSearch!.attributeMappingExcludeAttributesLabel}
                                    <Tooltip
                                        placement='right'
                                        title={translations.conversationalSearch!.attributeMappingExcludeAttributeTooltip}
                                    >
                                        <Icons.InfoOutlined sx={{ fontSize: '16px' }} />
                                    </Tooltip>
                                </label>
                                <AutoCompleteWithChip
                                    multiple
                                    size='small'
                                    disableCloseOnSelect
                                    options={options}
                                    value={options.filter(o => values.excludedAttributes.includes(o.id))}
                                    isOptionEqualToValue={(option, value) => option.id === value.id}
                                    onChange={async (_event, newValue) => {
                                        const selectedOptions = (newValue ?? []) as Array<{ label: string; id: string }>;
                                        await setFieldValue('excludedAttributes', selectedOptions.map(o => o.id));
                                        setFieldTouched('excludedAttributes', true, false);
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
                                    renderOption={(props, option, { selected }) => {
                                        return (
                                            <li {...props}>
                                                <Checkbox
                                                    style={{ marginRight: 8 }}
                                                    checked={selected}
                                                />
                                                {option.label}
                                            </li>
                                        );
                                    }}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            fullWidth
                                            name='excludedAttributes'
                                            variant='outlined'
                                            placeholder={translations.conversationalSearch!.attributeMappingExcludeAttributePlaceholder}
                                            error={touched.excludedAttributes && Boolean(errors.excludedAttributes)}
                                            helperText={<ErrorMessage name='excludedAttributes' />}
                                        />
                                    )}
                                />
                            </FormControl>
                        </Container>
                    </>
                );
            }}
        </PageForm>
    );
};

export default AttributeMappingsForm;
