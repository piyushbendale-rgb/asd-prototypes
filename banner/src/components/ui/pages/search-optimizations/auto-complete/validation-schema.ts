import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    popularSearchTimeFrame: Yup.number()
        .typeError(translations.application!.validations.numberOnly)
        .moreThan(0, translations.autoComplete!.popularSearchTimeFrameValidationMessage)
        .lessThan(91, translations.autoComplete!.popularSearchTimeFrameValidationMessage)
        .integer(translations.application!.validations.positiveNumberOnly)
        .positive(translations.application!.validations.positiveNumberOnly)
        .required(translations.application!.validations.required)
        .test(
            'no-trailing-dot',
            translations.application!.validations.numberOnly,
            function (_value) {
                const raw = this.originalValue;
                if (raw === undefined || raw === null || raw === '') return true;
                return /^\d+$/.test(String(raw));
            }
        ),
});
