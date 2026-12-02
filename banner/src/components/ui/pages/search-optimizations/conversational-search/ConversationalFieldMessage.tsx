import { useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { FormData } from '@/components/ui/pages/search-optimizations/conversational-search/ConfigurationsForm';
import { FormControl } from '@/components/ui/pages/search-optimizations/conversational-search/styles/ConfigurationsForm.style';

const ConversationalFieldMessage: React.FC<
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
                <FormControl>
                    <label htmlFor='greetingMessage'>
                        {translations.conversationalSearch!.greetingMessageLabel}
                        <span> *</span>
                    </label>
                    <Typography>{translations.conversationalSearch!.greetingMessageSubTitle}</Typography>
                    <TextField
                        fullWidth
                        size='small'
                        id='greetingMessage'
                        name='greetingMessage'
                        variant='outlined'
                        value={values.greetingMessage}
                        onChange={handleChange}
                        onKeyDown={() => setFieldTouched('greetingMessage')}
                        placeholder={translations.conversationalSearch!.greetingMessagePlaceholder}
                        error={(errors.greetingMessage && touched.greetingMessage) || false}
                        helperText={<ErrorMessage name='greetingMessage' />}
                    />
                </FormControl>
                <FormControl>
                    <label htmlFor='aboutStore'>
                        {translations.conversationalSearch!.aboutYourStoreLabel}
                        <span> *</span>
                    </label>
                    <Typography>{translations.conversationalSearch!.aboutYourStoreSubTitle}</Typography>
                    <TextField
                        fullWidth
                        multiline
                        rows={6}
                        id='aboutStore'
                        name='aboutStore'
                        variant='outlined'
                        value={values.aboutStore}
                        placeholder={translations.conversationalSearch!.aboutYourStorePlaceholder}
                        onChange={handleChange}
                        onKeyDown={() => setFieldTouched('aboutStore')}
                        error={(errors.aboutStore && touched.aboutStore) || false}
                        helperText={<ErrorMessage name='aboutStore' />}
                    />
                </FormControl>
            </>
        );
    };

export default ConversationalFieldMessage;
