import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>, autoCompleteCurations: Array<{ query: string }>
) => Yup.object().shape({
    query: Yup.string()
        .trim()
        .max(60, translations.autoComplete!.maxCharLimitExceedValidationMessage)
        .test(
            'duplicate-query',
            translations.autoComplete!.excludeTermduplicateQueriesValidationErrorMessage,
            (value) => {
                if (!value) return true;

                if (!autoCompleteCurations.some(item => item.query === value.trim().replace(/\s+/g, ' ').toLowerCase())) {
                    return true;
                }
                return false;
            }
        )
});
