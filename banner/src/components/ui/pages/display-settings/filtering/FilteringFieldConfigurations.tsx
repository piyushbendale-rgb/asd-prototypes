import { useSearchConfigurations, useTranslation } from '@/store';
import FieldFacetWidgetType from '@/enums/field-facet-widget-type';
import SearchConfigurationName from '@/enums/search-configuration-name';
import FieldFacetMultipleChoice from '@/enums/field-facet-multiple-choice';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { FormData } from '@/components/ui/pages/display-settings/filtering/FilteringForm';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { DoubleFieldContainer, FormControl } from '@/components/ui/pages/display-settings/filtering/styles/FilteringForm.style';
import { facetLimitOptions, facetMultipleChoices, facetSortOptions, facetWidgetTypes, prefixDefaultFacetLimit } from '@/components/ui/pages/display-settings/filtering/constants';

const FilteringFieldConfigurations: React.FC<
    {
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        values: FormikValues;
        facetWidgetTypeOptions: string[];
    }
> = (
    {
        errors,
        touched,
        setFieldValue,
        values,
        facetWidgetTypeOptions
    }
) => {
        const { translations } = useTranslation();
        const { searchConfigurations } = useSearchConfigurations();
        const defaultMaxValueConfig = searchConfigurations?.[SearchConfigurationName.FACET_LIMIT];

        return (
            <>
                <DoubleFieldContainer>
                    <FormControl>
                        <label htmlFor={'facetSort'}>
                            {translations.filtering!.listColumnSortLabel}
                        </label>
                        <StandardSelect
                            size="small"
                            displayEmpty
                            name='facetSort'
                            fullWidth
                            className='display_empty'
                            variant="outlined"
                            value={values.facetSort}
                            disabled={
                                values.selectedField === null
                                || values.facetWidgetType === FieldFacetWidgetType.SLIDER
                            }
                            error={touched.facetSort && Boolean(errors?.facetSort ?? false)}
                            onChange={(event: any) => setFieldValue('facetSort', event.target.value)}
                            helperText={<ErrorMessage name="facetSort" />}
                            data-automationtestid='form-facetsort-textfield'
                        >
                            <MenuItem disabled value="" className='empty-placeholder'>
                                {translations.filtering!.createFormSelectFieldLabel}
                            </MenuItem>
                            {Object.keys(facetSortOptions).map(
                                (key: string) => (
                                    <MenuItem
                                        key={key}
                                        value={key}
                                    >
                                        {facetSortOptions[key].value}
                                    </MenuItem>
                                ),
                            )}
                        </StandardSelect>
                    </FormControl>
                    <FormControl>
                        <label htmlFor={'facetLimit'}>
                            {translations.filtering!.listColumnMaxValuesLabel}
                        </label>
                        <StandardSelect
                            size="small"
                            displayEmpty
                            name='facetLimit'
                            fullWidth
                            className='display_empty'
                            variant="outlined"
                            value={values.facetLimit === null ? 'null' : `${values.facetLimit}`}
                            disabled={values.selectedField === null}
                            error={touched.facetLimit && Boolean(errors?.facetLimit ?? false)}
                            onChange={(event: any) => setFieldValue('facetLimit', event.target.value === 'null' ? null : Number(event.target.value))}
                            helperText={<ErrorMessage name="facetLimit" />}
                            data-automationtestid='form-facetlimit-textfield'
                        >
                            <MenuItem disabled value="" className='empty-placeholder'>
                                {translations.filtering!.createFormSelectFieldLabel}
                            </MenuItem>
                            <MenuItem value='null'>
                                {`${prefixDefaultFacetLimit} ${facetLimitOptions[defaultMaxValueConfig?.value ?? ''] || '0'}`}
                            </MenuItem>
                            {Object.keys(facetLimitOptions).map(
                                (key: string) => (
                                    <MenuItem key={key} value={key}>
                                        {facetLimitOptions[key]}
                                    </MenuItem>
                                ),
                            )}
                        </StandardSelect>
                    </FormControl>
                </DoubleFieldContainer>
                <DoubleFieldContainer>
                    <FormControl>
                        <label htmlFor={'facetMultipleChoice'}>
                            {translations.filtering!.listColumnSelectionLabel}
                        </label>
                        <StandardSelect
                            size="small"
                            displayEmpty
                            name='facetMultipleChoice'
                            fullWidth
                            className='display_empty'
                            variant="outlined"
                            value={values.facetMultipleChoice}
                            disabled={
                                values.selectedField === null
                                || [FieldFacetWidgetType.SLIDER, FieldFacetWidgetType.HIERARCHY].includes(values.facetWidgetType)
                            }
                            error={touched.facetMultipleChoice && Boolean(errors?.facetMultipleChoice ?? false)}
                            onChange={(event: any) => setFieldValue('facetMultipleChoice', event.target.value)}
                            helperText={<ErrorMessage name="facetMultipleChoice" />}
                            data-automationtestid='form-facetmultiplechoice-textfield'
                        >
                            <MenuItem disabled value="" className='empty-placeholder'>
                                {translations.filtering!.createFormSelectFieldLabel}
                            </MenuItem>
                            {Object.keys(facetMultipleChoices).map(
                                (key: string) => (
                                    <MenuItem
                                        key={key}
                                        value={key}
                                    >
                                        {facetMultipleChoices[key]}
                                    </MenuItem>
                                ),
                            )}
                        </StandardSelect>
                    </FormControl>
                    <FormControl>
                        <label htmlFor={'facetWidgetType'}>
                            {translations.filtering!.listColumnDisplayLabel}
                        </label>
                        <StandardSelect
                            size="small"
                            displayEmpty
                            name='facetWidgetType'
                            fullWidth
                            className='display_empty'
                            variant="outlined"
                            value={values.facetWidgetType}
                            disabled={values.selectedField === null}
                            error={touched.facetWidgetType && Boolean(errors?.facetWidgetType ?? false)}
                            onChange={(event: any) => {
                                setFieldValue('facetWidgetType', event.target.value);
                                if (event.target.value === FieldFacetWidgetType.HIERARCHY) {
                                    setFieldValue('facetMultipleChoice', FieldFacetMultipleChoice.SINGLE);
                                } else if (event.target.value === FieldFacetWidgetType.SLIDER) {
                                    setFieldValue('facetMultipleChoice', FieldFacetMultipleChoice.MULTIPLE_UNION);
                                    setFieldValue('facetSort', facetSortOptions[''].key);
                                }
                            }}
                            helperText={<ErrorMessage name="facetWidgetType" />}
                            data-automationtestid='form-facetwidgettype-textfield'
                        >
                            <MenuItem disabled value="" className='empty-placeholder'>
                                {translations.filtering!.createFormSelectFieldLabel}
                            </MenuItem>
                            {facetWidgetTypeOptions.map((key) => (
                                <MenuItem key={key} value={key}>
                                    {facetWidgetTypes[key]}
                                </MenuItem>
                            ))}
                        </StandardSelect>
                    </FormControl>
                </DoubleFieldContainer>
            </>
        );
    };

export default FilteringFieldConfigurations;
