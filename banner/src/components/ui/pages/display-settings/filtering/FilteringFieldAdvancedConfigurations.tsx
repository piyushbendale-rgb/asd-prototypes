import { useTranslation } from '@/store';
import Box from '@/components/ui/common/elements/layout/Box';
import FieldFacetWidgetType from '@/enums/field-facet-widget-type';
import TextField from '@/components/ui/common/elements/input/TextField';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { FormData } from '@/components/ui/pages/display-settings/filtering/FilteringForm';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { FormControl } from '@/components/ui/pages/display-settings/filtering/styles/FilteringForm.style';
import { facetHierarchyDelimiters, facetPresets, facetSortOptions } from '@/components/ui/pages/display-settings/filtering/constants';

const FilteringFieldAdvancedConfigurations: React.FC<
    {
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
        values: FormikValues;
        fieldOfTypeIntFloat: boolean;
    }
> = (
    {
        errors,
        touched,
        setFieldValue,
        setFieldTouched,
        values,
        fieldOfTypeIntFloat
    }
) => {
        const { translations } = useTranslation();
        return (
            <>
                {/* Custom Sort Values */}
                {values.facetSort === facetSortOptions.custom.key ?
                    <Box>
                        <FormControl>
                            <label htmlFor="facetSortSpecifics">
                                {translations.filtering!.createFormCustomSortValuesLabel}
                            </label>
                            <TextField
                                id="facetSortSpecifics"
                                name="facetSortSpecifics"
                                value={values.facetSortSpecifics}
                                onChange={(event) => setFieldValue('facetSortSpecifics', event.target.value)}
                                onKeyDown={() => setFieldTouched('facetSortSpecifics')}
                                placeholder={translations.filtering!.createFormCustomSortValuesPlaceholderLabel}
                                fullWidth
                                variant="outlined"
                                multiline
                                rows={6}
                                error={
                                    (errors.facetSortSpecifics && touched.facetSortSpecifics) ||
                                    false
                                }
                                helperText={<ErrorMessage name="facetSortSpecifics" />}
                                data-automationtestid='form-facetsortspecifics-textfield'
                            />
                        </FormControl>
                    </Box>
                    : null}
                {/* Hierachy Delimeter */}
                {values.facetWidgetType === FieldFacetWidgetType.HIERARCHY && !fieldOfTypeIntFloat ?
                    <Box>
                        <FormControl>
                            <label htmlFor={'hierarchyDelimiter'}>
                                {translations.filtering!.createFormHierarchyDelimiterLabel}
                            </label>
                            <StandardSelect
                                size="small"
                                displayEmpty
                                name='hierarchyDelimiter'
                                fullWidth
                                className='display_empty'
                                variant="outlined"
                                value={values.hierarchyDelimiter}
                                error={touched.hierarchyDelimiter && Boolean(errors?.hierarchyDelimiter ?? false)}
                                helperText={<ErrorMessage name="hierarchyDelimiter" />}
                                onChange={(event: any) => setFieldValue('hierarchyDelimiter', event.target.value)}
                                data-automationtestid='form-hierarchydelimiter-textfield'
                            >
                                <MenuItem disabled value="" className='empty-placeholder'>
                                    {translations.filtering!.createFormSelectFieldLabel}
                                </MenuItem>
                                {facetHierarchyDelimiters.map(
                                    (delimiter: string) => (
                                        <MenuItem
                                            key={delimiter}
                                            value={delimiter}
                                        >
                                            {delimiter}
                                        </MenuItem>
                                    ),
                                )}
                            </StandardSelect>
                        </FormControl>
                    </Box>
                    : null}
                {/* Slider Format */}
                {values.facetWidgetType === FieldFacetWidgetType.SLIDER && fieldOfTypeIntFloat ?
                    <Box sx={{ display: 'flex', gap: 3 }}>
                        <FormControl>
                            <label htmlFor={'facetSliderFormatSelect'}>
                                {translations.filtering!.createFormSliderFormatLabel}
                            </label>
                            <StandardSelect
                                size="small"
                                displayEmpty
                                name='facetSliderFormatSelect'
                                fullWidth
                                className='display_empty'
                                variant="outlined"
                                value={values.facetSliderFormatSelect}
                                error={touched.facetSliderFormatSelect && Boolean(errors?.facetSliderFormatSelect ?? false)}
                                helperText={<ErrorMessage name="facetSliderFormatSelect" />}
                                onChange={(event: any) => {
                                    setFieldValue('facetSliderFormatSelect', event.target.value);
                                    if (event.target.value === facetPresets.custom.key) {
                                        setFieldValue('facetSliderFormat',
                                            values.facetSliderFormat ?? Object.keys(facetPresets)[0]);
                                    } else {
                                        setFieldValue('facetSliderFormat', event.target.value);
                                    }
                                }}
                                data-automationtestid='form-facetsliderformatselect-textfield'
                            >
                                <MenuItem disabled value="" className='empty-placeholder'>
                                    {translations.filtering!.createFormSelectFieldLabel}
                                </MenuItem>
                                {Object.keys(facetPresets).map(
                                    (key: string) => (
                                        <MenuItem
                                            key={key}
                                            value={key}
                                        >
                                            {facetPresets[key].value}
                                        </MenuItem>
                                    ),
                                )}
                            </StandardSelect>
                        </FormControl>
                        {values.facetSliderFormatSelect === facetPresets.custom.key ?
                            <FormControl>
                                <label htmlFor="facetSliderFormat">
                                    {translations.filtering!.createFormSliderValueLabel}
                                </label>
                                <TextField
                                    size="small"
                                    id="facetSliderFormat"
                                    name="facetSliderFormat"
                                    value={values.facetSliderFormat}
                                    onChange={(event: any) => setFieldValue('facetSliderFormat', event.target.value)}
                                    onKeyDown={() => setFieldTouched('facetSliderFormat')}
                                    placeholder={translations.filtering!.createFormCustomSortValuesPlaceholderLabel}
                                    fullWidth
                                    variant="outlined"
                                    error={
                                        (errors.facetSliderFormat && touched.facetSliderFormat) ||
                                        false
                                    }
                                    helperText={<ErrorMessage name="facetSliderFormat" />}
                                    data-automationtestid='form-facetsliderformat-textfield'
                                />
                            </FormControl>
                            : null}
                    </Box>
                    : null}
                {/* Filter Ranges */}
                {values.facetWidgetType === FieldFacetWidgetType.LIST && fieldOfTypeIntFloat ?
                    <Box>
                        <FormControl>
                            <label htmlFor="facetRanges">
                                {translations.filtering!.createFormFilterRangesTextLabel}
                            </label>
                            <TextField
                                id="facetRanges"
                                name="facetRanges"
                                value={values.facetRanges}
                                onChange={(event: any) => setFieldValue('facetRanges', event.target.value)}
                                onKeyDown={() => setFieldTouched('facetRanges')}
                                placeholder={translations.filtering!.createFormCustomSortValuesPlaceholderLabel}
                                fullWidth
                                variant="outlined"
                                multiline
                                rows={6}
                                helperText={<ErrorMessage name="facetRanges" />}
                                data-automationtestid='form-facetranges-textfield'
                            />
                        </FormControl>
                    </Box>
                    : null}
            </>
        );
    };

export default FilteringFieldAdvancedConfigurations;
