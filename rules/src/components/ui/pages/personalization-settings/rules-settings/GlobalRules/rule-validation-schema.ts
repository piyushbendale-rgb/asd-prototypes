import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const basicRuleSchema = (translations: Partial<Translations>) => Yup.object().shape({
    field: Yup.string().required(translations.application!.validations.required),
    operator: Yup.string().required(translations.application!.validations.required),
    operand: Yup.array()
        .of(Yup.string().required(translations.application!.validations.required))
        .min(1, translations.application!.validations.required)
        .required(translations.application!.validations.required),
});

export const advancedRulesSchema = (translations: Partial<Translations>) => Yup.lazy((value): Yup.Schema<any> => {
    if (value && value.ruleType === 'advanced') {
        return Yup.object().shape({
            sets: Yup.array().of(advancedRulesSchema(translations))
                .min(1, translations.personalizationSettings!.minRuleRequiredMessage)
                .required(translations.personalizationSettings!.minRuleRequiredMessage),
        });
    }

    return Yup.object().shape({});
});
