import { useState } from 'react';
import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useKeyboardShortcutHandler from '@/hooks/useKeyboardShortcutHandler';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { FormData } from '@/components/ui/pages/search-optimizations/advanced-settings/HybridSearchForm';
import { Card, SectionBox, FormControl, AddButton, ChipItems, NoDataBox, Chip, } from '@/components/ui/pages/search-optimizations/advanced-settings/styles/HybridFieldTriggerKeywords.style';

const HybridFieldTriggerKeywords: React.FC<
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
        const [inputValueTriggerKeywords, setInputValueTriggerKeywords] = useState('');
        const handleAddTriggerKeywords = () => {
            const value = inputValueTriggerKeywords.trim();
            const safeValues =
                errors.hybridSearchTriggerKeywords && touched.hybridSearchTriggerKeywords
                    ? values.hybridSearchTriggerKeywords.slice(0, -1)
                    : values.hybridSearchTriggerKeywords.slice(0, 15);
            setFieldValue('hybridSearchTriggerKeywords', [...safeValues, value]);
            setInputValueTriggerKeywords('');
        };

        const handleTriggerKeywordsKeyDown = useKeyboardShortcutHandler({
            bindings: [
                { key: 'Enter', preventDefault: true, handler: handleAddTriggerKeywords },
                { key: 'Backspace', handler: (event) => { if (!inputValueTriggerKeywords) event.stopPropagation(); } }
            ]
        });

        return (
            <>
                <Card>
                    <Typography>{translations.advancedSettings!.keywordsTitle}</Typography>
                    <Typography>{translations.advancedSettings!.keywordsSubTitle}</Typography>
                    <SectionBox>
                        <FormControl>
                            <TextField
                                fullWidth
                                size='small'
                                variant='outlined'
                                id='hybridSearchTriggerKeywords'
                                name='hybridSearchTriggerKeywords'
                                value={inputValueTriggerKeywords}
                                placeholder={translations.advancedSettings!.keywordTextFieldPlaceholder}
                                error={Boolean(errors.hybridSearchTriggerKeywords && touched.hybridSearchTriggerKeywords)}
                                helperText={<ErrorMessage name='hybridSearchTriggerKeywords' />}
                                onChange={(e) => setInputValueTriggerKeywords(e.target.value)}
                                onBlur={() => {
                                    values.hybridSearchTriggerKeywords.length > 5
                                        && setFieldTouched('hybridSearchTriggerKeywords', false);
                                    if (Boolean(errors.hybridSearchTriggerKeywords && touched.hybridSearchTriggerKeywords)
                                        && values.hybridSearchTriggerKeywords.length > 0) {
                                        const updated = values.hybridSearchTriggerKeywords.slice(0, -1);
                                        setFieldValue('hybridSearchTriggerKeywords', updated);
                                        setFieldTouched('hybridSearchTriggerKeywords', false);
                                    }
                                }}
                                onKeyDown={(e) => {
                                    setFieldTouched('hybridSearchTriggerKeywords', true);
                                    handleTriggerKeywordsKeyDown(e);
                                }}
                                InputProps={{
                                    endAdornment: (
                                        <AddButton
                                            variant='contained'
                                            endIcon={<Icons.Add />}
                                            onMouseDown={(e) => e.preventDefault()}
                                            onClick={() => {
                                                setFieldTouched('hybridSearchTriggerKeywords', true);
                                                handleAddTriggerKeywords();
                                            }}
                                        >
                                            {translations.advancedSettings!.formAddButtonLabel}
                                        </AddButton>
                                    ),
                                }}
                            />
                            {values.hybridSearchTriggerKeywords &&
                                (values.hybridSearchTriggerKeywords.length > 0 ? (
                                    <Box>
                                        <ChipItems>
                                            {(errors.hybridSearchTriggerKeywords && touched.hybridSearchTriggerKeywords
                                                ? values.hybridSearchTriggerKeywords.slice(0, -1)
                                                : values.hybridSearchTriggerKeywords.slice(0, 15)
                                            ).map((option: string, index: number) => (
                                                <Chip
                                                    key={`${option}-${index}`}
                                                    variant='outlined'
                                                    label={option}
                                                    deleteIcon={<Icons.Close />}
                                                    onDelete={(e) => {
                                                        e.stopPropagation();
                                                        const updated = values.hybridSearchTriggerKeywords.filter(
                                                            (_: string, i: number) => i !== index
                                                        );
                                                        setFieldValue('hybridSearchTriggerKeywords', updated);
                                                    }}
                                                />
                                            ))}
                                        </ChipItems>
                                    </Box>
                                ) : (
                                    <NoDataBox
                                        text={translations.advancedSettings!.formNoDataText}
                                    />
                                ))}
                        </FormControl>
                    </SectionBox>
                </Card>
            </>
        );
    };

export default HybridFieldTriggerKeywords;
