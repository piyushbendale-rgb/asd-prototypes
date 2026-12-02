import { useTranslation } from '@/store';
import { useEffect, useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import CommunicationTone from '@/enums/communication-tone-type';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useKeyboardShortcutHandler from '@/hooks/useKeyboardShortcutHandler';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { FormData } from '@/components/ui/pages/search-optimizations/conversational-search/ConfigurationsForm';
import { FormControl, ChipItems, Chip, AddButton, NoDataBox } from '@/components/ui/pages/search-optimizations/conversational-search/styles/ConfigurationsForm.style';

const ConversationalFieldQuestionAndTone: React.FC<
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
       //TODO: Eliminate this useEffect and manage the logic via the TextField onChange handler
        useEffect(() => {
            // if no validation error → clear input
            if (!errors.frequentQuestions) setInputValueFrequentQuestions('');
            if (!errors.topCategories) setInputValueTopCategories('');
        }, [errors.frequentQuestions, errors.topCategories]);

        const { translations } = useTranslation();
        const [inputValueTopCategories, setInputValueTopCategories] = useState('');
        const [inputValueFrequentQuestions, setInputValueFrequentQuestions] = useState('');
        const handleAddFrequentQuestion = () => {
            const value = inputValueFrequentQuestions.trim();
            const safeValues =
                errors.frequentQuestions && touched.frequentQuestions
                    ? values.frequentQuestions.slice(0, -1)
                    : values.frequentQuestions.slice(0, 5);
            setFieldValue('frequentQuestions', [...safeValues, value]);
        };

        const handleAddTopCategories = () => {
            const value = inputValueTopCategories.trim();
            const safeValues =
                errors.topCategories && touched.topCategories
                    ? values.topCategories.slice(0, -1)
                    : values.topCategories.slice(0, 10);
            setFieldValue('topCategories', [...safeValues, value]);
        };

        const handleFrequentQuestionsKeyDown = useKeyboardShortcutHandler({
            bindings: [
                { key: 'Enter', preventDefault: true, handler: handleAddFrequentQuestion },
                { key: 'Backspace', handler: (event) => { if (!inputValueFrequentQuestions) event.stopPropagation(); } }
            ]
        });
        const handleTopCategoriesKeyDown = useKeyboardShortcutHandler({
            bindings: [
                { key: 'Enter', preventDefault: true, handler: handleAddTopCategories },
                { key: 'Backspace', handler: (event) => { if (!inputValueTopCategories) event.stopPropagation(); } }
            ]
        });

        return (
            <>
                <FormControl>
                    <label htmlFor='frequentQuestions'>
                        {translations.conversationalSearch!.frequentlyQuestionSuggestionsLabel}
                    </label>

                    <Typography>
                        {translations.conversationalSearch!.frequentlyQuestionSuggestionsSubTitle}
                    </Typography>

                    <TextField
                        fullWidth
                        size='small'
                        variant='outlined'
                        id='frequentQuestions'
                        name='frequentQuestions'
                        value={inputValueFrequentQuestions}
                        placeholder={
                            translations.conversationalSearch!.frequentlyQuestionSuggestionsPlaceholder
                        }
                        error={Boolean(errors.frequentQuestions && touched.frequentQuestions)}
                        helperText={<ErrorMessage name='frequentQuestions' />}
                        onChange={(e) => setInputValueFrequentQuestions(e.target.value)}
                        onBlur={() => {
                            values.frequentQuestions.length > 5
                                && setFieldTouched('frequentQuestions', false);
                            if (Boolean(errors.frequentQuestions && touched.frequentQuestions)
                                && values.frequentQuestions.length > 0) {
                                const updated = values.frequentQuestions.slice(0, -1);
                                setFieldValue('frequentQuestions', updated);
                                setFieldTouched('frequentQuestions', false);
                            }
                        }}
                        onKeyDown={(e) => {
                            setFieldTouched('frequentQuestions', true);
                            handleFrequentQuestionsKeyDown(e);
                        }}
                        InputProps={{
                            endAdornment: (
                                <AddButton
                                    variant='contained'
                                    endIcon={<Icons.Add />}
                                    onMouseDown={(e) => e.preventDefault()}
                                    onClick={() => {
                                        setFieldTouched('frequentQuestions', true);
                                        handleAddFrequentQuestion();
                                    }}
                                >
                                    {translations.conversationalSearch!.formAddButtonLabel}
                                </AddButton>
                            ),
                        }}
                    />
                    {values.frequentQuestions &&
                        (values.frequentQuestions.length > 0 ? (
                            <Box>
                                <ChipItems>
                                    {(errors.frequentQuestions && touched.frequentQuestions
                                        ? values.frequentQuestions.slice(0, -1)
                                        : values.frequentQuestions.slice(0, 5)
                                    ).map((option: string, index: number) => (
                                        <Chip
                                            key={`${option}-${index}`}
                                            variant='outlined'
                                            label={option}
                                            deleteIcon={<Icons.Close />}
                                            onDelete={(e) => {
                                                e.stopPropagation();
                                                const updated = values.frequentQuestions.filter(
                                                    (_: string, i: number) => i !== index
                                                );
                                                setFieldValue('frequentQuestions', updated);
                                            }}
                                        />
                                    ))}
                                </ChipItems>
                            </Box>
                        ) : (
                            <NoDataBox
                                text={translations.conversationalSearch!.formNoDataText}
                            />
                        ))}
                </FormControl>
                <FormControl>
                    <label htmlFor='communicationTone'>
                        {translations.conversationalSearch!.communicationToneLabel}
                    </label>
                    <Typography>{translations.conversationalSearch!.communicationToneSubTitle}</Typography>
                    <StandardSelect
                        name='communicationTone'
                        size='small'
                        fullWidth
                        variant='outlined'
                        value={values.communicationTone}
                        placeholder={translations.conversationalSearch!.communicationTonePlaceholder}
                        error={touched.communicationTone && Boolean(errors?.communicationTone ?? false)}
                        onChange={(event: any) => setFieldValue('communicationTone', event.target.value)}
                        helperText={<ErrorMessage name={'communicationTone'} />}
                    >
                        {Object.values(CommunicationTone).map((value) => (
                            <MenuItem key={value} value={value}>
                                {translations.conversationalSearch?.[`CommunicationTone-${value}`] ?? value}
                            </MenuItem>
                        ))}
                    </StandardSelect>
                </FormControl>
                <FormControl>
                    <label htmlFor='topCategories'>
                        {translations.conversationalSearch!.topCategoriesLabel}
                        <span> *</span>
                    </label>
                    <Typography>{translations.conversationalSearch!.topCategoriesSubTitle}</Typography>
                    <TextField
                        fullWidth
                        size='small'
                        variant='outlined'
                        id='topCategories'
                        name='topCategories'
                        value={inputValueTopCategories}
                        placeholder={
                            translations.conversationalSearch!.topCategoriesPlaceholder
                        }
                        error={Boolean(errors.topCategories && touched.topCategories)}
                        helperText={<ErrorMessage name='topCategories' />}
                        onChange={(e) => setInputValueTopCategories(e.target.value)}
                        onBlur={() => {
                            values.topCategories.length > 10
                                && setFieldTouched('topCategories', false);
                            if (Boolean(errors.topCategories && touched.topCategories)
                                && values.topCategories.length > 0) {
                                const updated = values.topCategories.slice(0, -1);
                                setFieldValue('topCategories', updated);
                                setFieldTouched('topCategories', false);
                            }
                        }}
                        onKeyDown={(e) => {
                            setFieldTouched('topCategories', true);
                            handleTopCategoriesKeyDown(e);
                        }}
                        InputProps={{
                            endAdornment: (
                                <AddButton
                                    variant='contained'
                                    endIcon={<Icons.Add />}
                                    onMouseDown={(e) => e.preventDefault()}
                                    onClick={() => {
                                        setFieldTouched('topCategories', true);
                                        handleAddTopCategories();
                                    }}
                                >
                                    {translations.conversationalSearch!.formAddButtonLabel}
                                </AddButton>
                            ),
                        }}
                    />
                    {values.topCategories &&
                        (values.topCategories.length > 0 ? (
                            <Box>
                                <ChipItems>
                                    {(errors.topCategories && touched.topCategories
                                        ? values.topCategories.slice(0, -1)
                                        : values.topCategories.slice(0, 10)
                                    ).map((option: string, index: number) => (
                                        <Chip
                                            key={`${option}-${index}`}
                                            variant='outlined'
                                            label={option}
                                            deleteIcon={<Icons.Close />}
                                            onDelete={(e) => {
                                                e.stopPropagation();
                                                const updated = values.topCategories.filter(
                                                    (_: string, i: number) => i !== index
                                                );
                                                setFieldValue('topCategories', updated);
                                            }}
                                        />
                                    ))}
                                </ChipItems>
                            </Box>
                        ) : (
                            <NoDataBox
                                text={translations.conversationalSearch!.formNoDataText}
                            />
                        ))}
                </FormControl>
            </>
        );
    };

export default ConversationalFieldQuestionAndTone;
