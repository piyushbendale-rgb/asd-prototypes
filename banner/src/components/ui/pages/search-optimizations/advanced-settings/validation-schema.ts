import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    threshold: Yup.lazy((_value, context) => {
        const { searchKey } = context.parent;
        // Only validate if only searchKey is active
        if (searchKey) {
            return Yup.string()
                .required(translations.application!.validations.required)
                .matches(/^[0-9+]+$/, translations.application!.validations.noCharactersOnlyNumber);
        }
        return Yup.string().notRequired();
    }),
    maxTermsForLooseSearchThreshold: Yup.lazy((_value, context) => {
        const { maxTermsForLooseSearch } = context.parent;
        // Only validate if only maxTermsForLooseSearch is active
        if (maxTermsForLooseSearch) {
            return Yup.string()
                .required(translations.application!.validations.required)
                .matches(/^[0-9+]+$/, translations.application!.validations.noCharactersOnlyNumber);
        }
        return Yup.string().notRequired();
    }),
    language: Yup.string()
        .required(translations.application!.validations.required)
});
