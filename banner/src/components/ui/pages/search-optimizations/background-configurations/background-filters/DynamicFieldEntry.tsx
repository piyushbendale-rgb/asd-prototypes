import React from 'react';
import { SelectChangeEvent } from '@mui/material';
import { useFields, useTranslation } from '@/store';
import { BackgroundFilter } from '@/models/BackgroundFilter';
import TextField from '@/components/ui/common/elements/input/TextField';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikValues, FormikTouched } from 'formik';
import { Box } from '@/components/ui/pages/search-optimizations/background-configurations/background-filters/styles/DynamicFieldEntry.style';
import { FormControl } from '@/components/ui/pages/search-optimizations/background-configurations/background-filters/styles/FilterForm.style';

/**TODO: Will revisit to simplify this component and error handling*/
type FormData = Omit<BackgroundFilter, 'filterFields'> & { value: [{ field?: number | ''; value?: string }] };

const DynamicFieldEntry: React.FC<
    {
        index: number;
        field: { field?: number | ''; value?: string };
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        fields: Array<number>;
        handleChange: (_event: SelectChangeEvent<number>) => void;
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        values: FormikValues;
    }
> = (
    {
        index,
        errors,
        touched,
        fields,
        setFieldTouched,
        setFieldValue,
        values,
    }
) => {
        const { translations } = useTranslation();
        const { fieldMapByKeyId } = useFields();
        const selectedFieldId = fields.find(fieldId => fieldId === values.value[index].field);
        const formattedEditValue = selectedFieldId ?
            {
                label: fieldMapByKeyId[selectedFieldId].name ?? '',
                id: selectedFieldId
            } : null;

        return (
            <Box>
                <FormControl>
                    {index === 0 && <label htmlFor={`field${index}`}>
                        {translations.backgroundConfigurations!.createFormFieldLabel}
                    </label>}
                    <Autocomplete
                        id={`field${index}`}
                        options={fields.map((fieldId) => ({
                            label: fieldMapByKeyId[fieldId].name,
                            id: fieldId
                        }))}
                        value={formattedEditValue}
                        onChange={async (_, value) => {
                            const fieldValue = value as { label: string; id: string | number; };
                            await setFieldValue(`value[${index}].field`, fieldValue?.id ?? '');
                            if (!fieldValue) {
                                setFieldTouched(`value[${index}].field`, true);
                            }
                        }}
                        isOptionEqualToValue={(option, value) => option.label === value.label && option.id === value.id}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                size="small"
                                fullWidth
                                name={`value[${index}].field`}
                                placeholder={translations.backgroundConfigurations!.createFormSelectFieldLabel}
                                error={Boolean(touched?.value?.[index]?.field) && Boolean(errors.value?.[index] ? (errors.value?.[index] as { field: string, value: string }).field : false)}
                                variant="outlined"
                                helperText={<ErrorMessage name={`value[${index}].field`} />}
                                data-automationtestid={`autocomplete-select-${index}`}
                            />
                        )}
                    />
                </FormControl>
                <FormControl>
                    {index === 0 && <label htmlFor={`value${index}`}>
                        {translations.backgroundConfigurations!.createFormFieldValueLabel}
                    </label>}
                    <TextField
                        fullWidth
                        size="small"
                        type="text"
                        variant="outlined"
                        id={`value[${index}].value`}
                        name={`value[${index}].value`}
                        value={values.value[index].value}
                        onKeyDown={() => setFieldTouched(`value[${index}].value`)}
                        placeholder={translations.backgroundConfigurations!.createFormFieldValuePlaceholder}
                        error={Boolean(touched?.value?.[index]?.value) && Boolean(errors.value?.[index] ? (errors.value?.[index] as { field: string, value: string }).value : false)}
                        helperText={<ErrorMessage name={`value[${index}].value`}
                            data-automationtestid={`form-value-${index}`} />}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFieldValue(`value[${index}].value`, e.target.value)}
                    />
                </FormControl>
            </Box>
        );
    };

export default DynamicFieldEntry;
