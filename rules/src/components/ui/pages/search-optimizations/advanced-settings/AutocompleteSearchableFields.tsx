import { useFields, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import { FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { FormData } from '@/components/ui/pages/search-optimizations/advanced-settings/AdvancedSettingsForm';
import { WarningMessage, SubSection, DividerLine, TitleBox, Title, InputLabel, FieldRow, FormControl } from '@/components/ui/pages/search-optimizations/advanced-settings/styles/AutocompleteSearchableFields.style';

const AutocompleteSearchableFields: React.FC<
    {
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        values: FormikValues;
    }
> = (
    {
        errors,
        touched,
        setFieldTouched,
        setFieldValue,
        values
    }
) => {
        const { translations } = useTranslation();
        const { fields, fieldMapByKeyId } = useFields();

        const searchableFields = fields.filter((fieldId: number) =>
            fieldMapByKeyId[fieldId].searchable || fieldMapByKeyId[fieldId].name === values.fieldName1 || fieldMapByKeyId[fieldId]?.name === values.fieldName2);

        const selectedFieldId1 = searchableFields.find((fieldId) => fieldMapByKeyId[fieldId].name === values.fieldName1);
        const selectedFieldId2 = searchableFields.find((fieldId) => fieldMapByKeyId[fieldId].name === values.fieldName2);
        const formattedEditValue1 = selectedFieldId1 ?
            {
                label: fieldMapByKeyId[selectedFieldId1]?.name,
                id: fieldMapByKeyId[selectedFieldId1]?.name
            } : null;

        const formattedEditValue2 = selectedFieldId2 ?
            {
                label: fieldMapByKeyId[selectedFieldId2]?.name,
                id: fieldMapByKeyId[selectedFieldId2]?.name
            } : null;

        return (
            <>
            <DividerLine />
                <SubSection>
                    <TitleBox>
                        <Title>{translations.advancedSettings!.autocompleteSearchableFieldsSectionLabel}</Title>
                    </TitleBox>
                </SubSection>
                <FieldRow>
                    <FormControl>
                        <InputLabel>{translations.advancedSettings!.autocompleteSearchableField1Label}</InputLabel>
                        <Autocomplete
                            options={
                                searchableFields
                                    .filter((fieldId) => fieldMapByKeyId[fieldId].name !== fieldMapByKeyId[selectedFieldId2 ?? 0]?.name)
                                    .map((fieldId) => ({ label: `${fieldMapByKeyId[fieldId].name}`, id: fieldMapByKeyId[fieldId].name ?? '' }))
                            }
                            value={formattedEditValue1}
                            onChange={async (_, value) => {
                                const fieldValue = value as { label: string; id: string | number; };
                                await setFieldValue('fieldName1', fieldValue?.label ?? '');
                                if (!fieldValue) {
                                    setFieldTouched('fieldName1', true);
                                }
                            }}
                            slotProps={{
                                popper: {
                                    sx: {
                                        zIndex: 9,
                                    },
                                },
                            }}
                            isOptionEqualToValue={(option, value) => option.label === value.label && option.id === value.id}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    fullWidth
                                    size='small'
                                    name='fieldName1'
                                    variant='outlined'
                                    value={values.fieldName1}
                                    error={touched.fieldName1 && Boolean(errors?.fieldName1 ?? false)}
                                    placeholder={translations.advancedSettings!.formFieldFieldPlaceholder}
                                    helperText={<WarningMessage>{fieldMapByKeyId[selectedFieldId1 ?? 0]?.searchable === false && values.fieldName1 !== '' && translations.advancedSettings!.autocompleteSearchableFieldWarning}</WarningMessage>}
                                />
                            )}
                        />
                    </FormControl>
                    <FormControl>
                        <InputLabel>{translations.advancedSettings!.autocompleteSearchableField2Label}</InputLabel>
                        <Autocomplete
                            options={
                                searchableFields
                                    .filter((fieldId) => fieldMapByKeyId[fieldId].name !== fieldMapByKeyId[selectedFieldId1 ?? 0]?.name)
                                    .map((fieldId) => ({ label: `${fieldMapByKeyId[fieldId].name}`, id: fieldMapByKeyId[fieldId].name ?? '' }))
                            }
                            value={formattedEditValue2}
                            onChange={async (_, value) => {
                                const fieldValue = value as { label: string; id: string | number; };
                                await setFieldValue('fieldName2', fieldValue?.label ?? '');
                                if (!fieldValue) {
                                    setFieldTouched('fieldName2', true);
                                }
                            }}
                            slotProps={{
                                popper: {
                                    sx: {
                                        zIndex: 9,
                                    },
                                },
                            }}
                            disabled={!formattedEditValue1?.label}
                            isOptionEqualToValue={(option, value) => option.label === value.label && option.id === value.id}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    fullWidth
                                    size='small'
                                    name='fieldName2'
                                    variant='outlined'
                                    value={values.fieldName2}
                                    error={touched.fieldName2 && Boolean(errors?.fieldName2 ?? false)}
                                    placeholder={translations.advancedSettings!.formFieldFieldPlaceholder}
                                    helperText={<WarningMessage>{fieldMapByKeyId[selectedFieldId2 ?? 0]?.searchable === false&& values.fieldName2 !== ''&& translations.advancedSettings!.autocompleteSearchableFieldWarning}</WarningMessage>}
                                />
                            )}
                        />
                    </FormControl>
                </FieldRow>
                <DividerLine />
            </>
        );
    };

export default AutocompleteSearchableFields;
