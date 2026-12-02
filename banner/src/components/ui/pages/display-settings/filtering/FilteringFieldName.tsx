import { Field } from '@/models/Field';
import FilteringType from '@/enums/filetring-type';
import { useFields, useTranslation } from '@/store';
import FieldFacetWidgetType from '@/enums/field-facet-widget-type';
import TextField from '@/components/ui/common/elements/input/TextField';
import FieldFacetMultipleChoice from '@/enums/field-facet-multiple-choice';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { FormControl } from '@/components/ui/pages/display-settings/filtering/styles/FilteringForm.style';
import { FormData, getComputedFieldLabel } from '@/components/ui/pages/display-settings/filtering/FilteringForm';
import { facetHierarchyDelimiters, facetLimitOptions, facetMultipleChoices, facetPresets, facetRanges, facetSortOptions, facetWidgetTypes } from '@/components/ui/pages/display-settings/filtering/constants';

const formatFacetRanges = (ranges: Field['facetRanges'] | null) => {
    const rangeList = ranges ?? facetRanges;
    return rangeList.map(({ value, displayValue }) => `${value}=${displayValue}`).join('\n');
};

const FilteringFieldName: React.FC<
    {
        type: FilteringType,
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        values: FormikValues;
    }
> = (
    {
        type,
        errors,
        touched,
        setFieldTouched,
        setFieldValue,
        values
    }
) => {
        const { translations } = useTranslation();
        const { fields, formState, pinnedFilters, smartSortedFilters, fieldMapByKeyId } = useFields();

        const filteredFields = fields.filter((fieldId: number) => !fieldMapByKeyId[fieldId]?.missing
            && !pinnedFilters.find((field: Field) => field.key === fieldMapByKeyId[fieldId]?.key)
            && !smartSortedFilters.find((field: Field) => field.key === fieldMapByKeyId[fieldId]?.key));

        const getSliderFormatValues = (values: Field | null) => {
            const facetSliderFormat = values?.facetSliderFormat;
            if (facetSliderFormat) {
                return facetPresets[facetSliderFormat]?.key !== facetSliderFormat ? facetPresets.custom.key : facetSliderFormat;
            }
            return '';
        };

        const updateOtherFormFields = (
            fieldId: number,
            setFieldValue: any
        ) => {
            const field = filteredFields.includes(fieldId) && fieldMapByKeyId[fieldId];

            if (field) {
                const facetSliderFormatSelect = getSliderFormatValues(field);
                setFieldValue('facetSort', facetSortOptions[field.facetSort]?.key ?? facetSortOptions[''].key);
                setFieldValue('facetLimit', field.facetLimit && facetLimitOptions[field.facetLimit] ? field.facetLimit : null);
                setFieldValue('facetMultipleChoice', facetMultipleChoices[field.facetMultipleChoice as string] ? field.facetMultipleChoice : FieldFacetMultipleChoice.MULTIPLE_UNION);
                setFieldValue('facetWidgetType', facetWidgetTypes[field.facetWidgetType as string] ? field.facetWidgetType : FieldFacetWidgetType.LIST);
                setFieldValue('order', type === FilteringType.PINNED ? 1 : -1);
                setFieldValue('facetType', field.type ?? '');
                setFieldValue('facetSortSpecifics', field.facetSortSpecifics ?? null);
                setFieldValue('hierarchyDelimiter', facetHierarchyDelimiters.includes(field.hierarchyDelimiter) ? field.hierarchyDelimiter : facetHierarchyDelimiters[0]);
                setFieldValue('facetSliderFormat', field.facetSliderFormat ?? null);
                setFieldValue('facetRanges', formatFacetRanges(field.facetRanges) ?? '');
                setFieldValue('facetCollapsed', field.facetCollapsed ?? false);
                setFieldValue('facetSliderFormatSelect', facetSliderFormatSelect ?? null);
                setFieldValue('displayName', field.displayName ?? '');
            }
        };

        return (
            <>
                <FormControl>
                    <label htmlFor={'selectedField'}>
                        {translations.filtering!.createFormFieldLabel}
                    </label>
                    <Autocomplete
                        disabled={formState.formType === 'edit'}
                        options={filteredFields.map((fieldId: number) =>
                        ({
                            label: getComputedFieldLabel(fieldMapByKeyId[fieldId], translations),
                            id: fieldId
                        }))}
                        value={values.selectedField}
                        onChange={async (_, value: any) => {
                            await setFieldValue('selectedField', value);
                            updateOtherFormFields(value?.id ?? 0, setFieldValue);
                            if (!value) {
                                setFieldTouched('selectedField', true);
                            }
                        }}
                        isOptionEqualToValue={(option, value) => {
                            return option.label === value.label && option.id === value.id;
                        }}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                size="small"
                                fullWidth
                                name="id"
                                variant="outlined"
                                inputProps={{
                                    ...params.inputProps,
                                    'data-1p-ignore': true,
                                }}
                                value={values.selectedField}
                                error={touched.selectedField && Boolean(errors?.selectedField ?? false)}
                                placeholder={translations.filtering!.createFormSelectFieldLabel}
                                helperText={<ErrorMessage name={'selectedField'} />}
                                data-automationtestid='form-field-textfield'
                            />
                        )}
                    />
                </FormControl>
                <FormControl>
                    <label htmlFor="displayName">
                        {translations.filtering!.listColumnLabel}
                    </label>
                    <TextField
                        size="small"
                        id="displayName"
                        name="displayName"
                        value={values.displayName}
                        onChange={(event) => setFieldValue('displayName', event.target.value)}
                        disabled={values.selectedField === null}
                        onKeyDown={() => setFieldTouched('displayName')}
                        placeholder={translations.filtering!.listColumnLabel}
                        fullWidth
                        variant="outlined"
                        error={(errors.displayName && touched.displayName) || false}
                        helperText={<ErrorMessage name="displayName" />}
                        data-automationtestid='form-displayname-textfield'
                    />
                </FormControl>
            </>
        );
    };

export default FilteringFieldName;
