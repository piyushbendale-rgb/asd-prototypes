import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';
import { basicRuleSchema, advancedRulesSchema } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/rule-validation-schema';

export const validationSchema = (translations: Partial<Translations>) => {
    return Yup.lazy((value) => {
        if (!value) {
            return Yup.object().notRequired();
        }

        if (value.type === 'multi') {
            return Yup.object().shape({
                name: Yup.string().required(translations.application!.validations.required),
                field: Yup.string().required(translations.application!.validations.required),
            });
        }

        if (value.ruleType === 'advanced') {
            return Yup.object().shape({
                name: Yup.string().required(translations.application!.validations.required),
                ruleType: Yup.string().oneOf(['advanced']).required(),
                setType: Yup.string().oneOf(['all', 'any', 'none']).required(),
                sets: Yup.array()
                    .of(advancedRulesSchema(translations))
                    .min(1, translations.personalizationSettings!.minRuleRequiredMessage)
                    .required(translations.personalizationSettings!.minRuleRequiredMessage),
            });
        }

        if (value.ruleType === 'basic') {
            return Yup.object().shape({
                name: Yup.string().required(translations.application!.validations.required),
                ...basicRuleSchema(translations).fields
            });
        }

        return Yup.object().shape({});
    });
};
