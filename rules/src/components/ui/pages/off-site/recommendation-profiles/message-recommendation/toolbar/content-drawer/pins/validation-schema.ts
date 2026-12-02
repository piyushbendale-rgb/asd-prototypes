import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) =>
    Yup.object().shape({
        position: Yup.number()
            .required(translations.application!.validations.required)
            .typeError(translations.application!.validations.numberOnly)
            .integer(translations.application!.validations.positiveNumberOnly)
            .positive(translations.application!.validations.positiveNumberOnly)
            .min(1, translations.application!.validations.pinPositionGreaterThan?.replace('__value__', '0'))
            .max(20, translations.application!.validations.pinPositionLesserThan?.replace('__value__', '21'))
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
