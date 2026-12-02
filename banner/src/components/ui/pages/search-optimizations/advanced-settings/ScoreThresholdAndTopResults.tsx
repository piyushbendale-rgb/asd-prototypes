import theme from '@/components/theme';
import { useTranslation } from '@/store';
import Box from '@/components/ui/common/elements/layout/Box';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { FormData } from '@/components/ui/pages/search-optimizations/advanced-settings/HybridSearchForm';
import { Card, SectionBox, FormControl } from '@/components/ui/pages/search-optimizations/advanced-settings/styles/ScoreThresholdAndTopResults.style';

const ScoreThresholdAndTopResults: React.FC<
    {
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
        handleChange: React.ChangeEventHandler<HTMLInputElement>;
        values: FormikValues;
    }
> = (
    {
        errors,
        touched,
        setFieldTouched,
        handleChange,
        values
    }
) => {
        const { translations } = useTranslation();

        return (
            <>
                <Card>
                    <FormControl>
                        <label>
                            {translations.advancedSettings!.scoreThresholdTitle}
                            <span> *</span>
                        </label>
                        <Typography>{translations.advancedSettings!.scoreThresholdSubTitle}</Typography>
                        <SectionBox>
                            <Typography>{translations.advancedSettings!.scoreThresholdTextFieldLabel}</Typography>
                            <Box sx={{ width: '387px' }}>
                                <TextField
                                    fullWidth
                                    size='small'
                                    variant='outlined'
                                    onChange={handleChange}
                                    id='hybridSearchSimilarityScoreThreshold'
                                    name='hybridSearchSimilarityScoreThreshold'
                                    value={values.hybridSearchSimilarityScoreThreshold}
                                    sx={{ background: theme.palette.primary.contrastText }}
                                    onKeyDown={() => setFieldTouched('hybridSearchSimilarityScoreThreshold')}
                                    placeholder={translations.advancedSettings!.scoreThresholdTextFieldPlaceholder}
                                    error={
                                        (errors.hybridSearchSimilarityScoreThreshold && touched.hybridSearchSimilarityScoreThreshold) ||
                                        false
                                    }
                                    helperText={<ErrorMessage name='hybridSearchSimilarityScoreThreshold' />}
                                />
                            </Box>
                        </SectionBox>
                    </FormControl>
                </Card>
                <Card>
                    <FormControl>
                        <label>
                            {translations.advancedSettings!.resultsTitle}
                            <span> *</span>
                        </label>
                        <Typography>{translations.advancedSettings!.resultsSubTitle}</Typography>
                        <SectionBox>
                            <Typography>{translations.advancedSettings!.resultsTextFieldLabel}</Typography>
                            <Box sx={{ width: '387px' }}>
                                <TextField
                                    fullWidth
                                    size='small'
                                    variant='outlined'
                                    onChange={handleChange}
                                    id='hybridSearchTopResults'
                                    name='hybridSearchTopResults'
                                    value={values.hybridSearchTopResults}
                                    sx={{ background: theme.palette.primary.contrastText }}
                                    onKeyDown={() => setFieldTouched('hybridSearchTopResults')}
                                    placeholder={translations.advancedSettings!.resultsTextFieldPlaceholder}
                                    error={
                                        (errors.hybridSearchTopResults && touched.hybridSearchTopResults) ||
                                        false
                                    }
                                    helperText={<ErrorMessage name='hybridSearchTopResults' />}
                                />
                            </Box>
                        </SectionBox>
                    </FormControl>
                </Card>
            </>
        );
    };

export default ScoreThresholdAndTopResults;
