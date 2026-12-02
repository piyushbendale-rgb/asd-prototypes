import { useTranslation } from '@/store';
import Box from '@/components/ui/common/elements/layout/Box';
import Switch from '@/components/ui/common/elements/input/Switch';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { FormData } from '@/components/ui/pages/display-settings/filtering/FilteringForm';
import { filterTypeOptions } from '@/components/ui/pages/display-settings/filtering/constants';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { DoubleFieldContainer, FormControl } from '@/components/ui/pages/display-settings/filtering/styles/FilteringForm.style';

const FilterTypeCollapse: React.FC<
    {
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        values: FormikValues;
    }
> = (
    {
        errors,
        touched,
        setFieldValue,
        values
    }
) => {
        const { translations } = useTranslation();
        return (
            <>
                <DoubleFieldContainer>
                    <FormControl>
                        <label htmlFor={'order'}>
                            {translations.filtering!.createFormFilterTypeLabel}
                        </label>
                        <StandardSelect
                            size="small"
                            displayEmpty
                            name='order'
                            fullWidth
                            className='display_empty'
                            variant="outlined"
                            value={values.order}
                            disabled={values.selectedField === null}
                            error={touched.order && Boolean(errors?.order ?? false)}
                            onChange={(event: any) => setFieldValue('order', event.target.value)}
                            helperText={<ErrorMessage name="order" />}
                            data-automationtestid='form-filtertype-textfield'
                        >
                            <MenuItem disabled value="" className='empty-placeholder'>
                                {translations.filtering!.createFormSelectFieldLabel}
                            </MenuItem>
                            {Object.keys(filterTypeOptions).map((key) => (
                                <MenuItem key={key} value={Number(key)}>
                                    {filterTypeOptions[key]}
                                </MenuItem>
                            ))}
                        </StandardSelect>
                    </FormControl>
                    <FormControl>
                        <label htmlFor={'facetCollapsed'}>
                            {translations.filtering!.createFormFilterCollapseFieldLabel}
                        </label>
                        <Box>
                            <Switch sx={{ display: 'flex', flexDirection: 'row' }}
                                label={values.facetCollapsed ?
                                    translations.filtering!.createFormFilterCollapseEnabledLabel :
                                    translations.filtering!.createFormFilterCollapseDisabledLabel
                                }
                                labelPlacement='end'
                                name="facetCollapsed"
                                checked={values.facetCollapsed}
                                onChange={(event: any) => setFieldValue('facetCollapsed', event.target.checked)}
                                disabled={values.selectedField === null}
                                data-automationtestid='form-facetcollapsed-textfield'
                            />
                        </Box>
                    </FormControl>
                </DoubleFieldContainer>
            </>
        );
    };

export default FilterTypeCollapse;
