import { useTranslation } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { FormData } from '@/components/ui/pages/search-optimizations/advanced-settings/HybridSearchForm';
import { queryLengthOptions } from '@/components/ui/pages/search-optimizations/advanced-settings/constants';
import { Card, SubSection, FieldBox, FieldBoxLabel, SectionBox, FormControl } from '@/components/ui/pages/search-optimizations/advanced-settings/styles/HybridFieldZeroResultAndThreshold.style';

const HybridFieldZeroResultAndThreshold: React.FC<
    {
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        handleChange: React.ChangeEventHandler<HTMLInputElement>;
        values: FormikValues;
    }
> = (
    {
        errors,
        touched,
        setFieldValue,
        handleChange,
        values
    }
) => {
        const { translations } = useTranslation();

        return (
            <>
                <Card>
                    <Typography>{translations.advancedSettings!.zeroResultsTitle}</Typography>
                    <Typography>{translations.advancedSettings!.zeroResultsSubTitle}</Typography>
                    <SubSection
                        shadow={true}
                        checked={values.hybridSearchZeroResultsEnabled}
                    >
                        <FieldBox>
                            <Checkbox
                                id='hybridSearchZeroResultsEnabled'
                                checked={values.hybridSearchZeroResultsEnabled}
                                onChange={handleChange}
                            />
                            <FieldBoxLabel>{translations.advancedSettings!.zeroResultsFieldLabel}</FieldBoxLabel>
                        </FieldBox>
                    </SubSection>
                </Card>
                <Card>
                    <Typography>{translations.advancedSettings!.queryThresholdTitle}</Typography>
                    <Typography>{translations.advancedSettings!.queryThresholdSubTitle}</Typography>
                    <SectionBox>
                        <Typography>{translations.advancedSettings!.queryThresholdTextFieldLabel}</Typography>
                        <FormControl sx={{ width: '387px' }}>
                            <StandardSelect
                                name='hybridSearchQueryLength'
                                size='small'
                                fullWidth
                                className='display_empty'
                                variant='outlined'
                                value={values.hybridSearchQueryLength}
                                error={touched.hybridSearchQueryLength && Boolean(errors?.hybridSearchQueryLength ?? false)}
                                onChange={(event: any) => {
                                    setFieldValue('hybridSearchQueryLength', event.target.value);
                                }}
                                helperText={<ErrorMessage name={'hybridSearchQueryLength'} />}
                            >
                                {queryLengthOptions.map((num) => (
                                    <MenuItem key={num} value={String(num)}>
                                        {num}
                                    </MenuItem>
                                ))}
                            </StandardSelect>
                        </FormControl>
                    </SectionBox>
                </Card>
            </>
        );
    };

export default HybridFieldZeroResultAndThreshold;
