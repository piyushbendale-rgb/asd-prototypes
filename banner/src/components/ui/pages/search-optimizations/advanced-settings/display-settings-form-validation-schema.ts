import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    resultsPerPage: Yup.number()
        .typeError(translations.application!.validations.numberOnly)
        .moreThan(0, translations.advancedSettings!.searchResultsPerPageLimit)
        .lessThan(101, translations.advancedSettings!.searchResultsPerPageLimit)
        .integer(translations.application!.validations.positiveNumberOnly)
        .positive(translations.application!.validations.positiveNumberOnly)
        .required(translations.application!.validations.required)
});
