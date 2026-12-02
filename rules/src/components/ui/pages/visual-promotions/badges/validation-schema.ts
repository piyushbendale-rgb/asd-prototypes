import * as Yup from 'yup';
import Step from '@/enums/badges';
import { FormattedTemplate } from '@/models/Badge';
import { Translations } from '@/store/translations/translation-types';
import { needsValue } from '@/components/ui/pages/visual-promotions/badges/helpers';
import { PropertyType } from '@/components/ui/pages/visual-promotions/badges/constants';

const URL_REGEX = /^(http:\/\/|https:\/\/).*/;
const INTEGER_REGEX = /^-?(?:0|[1-9]\d*)$/;
const DECIMAL_REGEX = /^-?((0|[1-9]\d*)?\.\d+|(0|[1-9]\d*))$/;;
const MAX_NAME_LENGTH = 35;
const MAX_LABEL_VALUE_LENGTH = 35;

const getPropertyValidations = (
    translations: Partial<Translations>,
    schema: Yup.StringSchema<string | undefined, Yup.AnyObject, undefined, ''>,
    template?: FormattedTemplate
) => {
    return template?.properties ? template?.properties.reduce((acc, p) => {
        if (p.type === PropertyType.URL) {
            return ({
                ...acc,
                url: schema.required(translations.application!.validations.required)
                    .url(translations.badges!.badgeImageInvalidUrl)
                    .test('valid-url', translations.badges!.badgeImageInvalidUrl,
                        (value: any) => {
                            if (!value) return false;
                            return URL_REGEX.test(value);
                        }
                    )
            });
        } else if (p.type === PropertyType.INTEGER) {
            return ({
                ...acc,
                [p.name]: schema.required(translations.application!.validations.required)
                    .test('valid-integer', translations.badges!.badgeFieldInvalidNumber,
                        (value: any) => {
                            if (!value) return false;
                            return INTEGER_REGEX.test(value);
                        }
                    )
            });
        } else if (p.type === PropertyType.DECIMAL) {
            return ({
                ...acc,
                [p.name]: schema.required(translations.application!.validations.required)
                    .test('valid-integer', translations.badges!.badgeFieldInvalidNumber,
                        (value: any) => {
                            if (!value) return false;
                            return DECIMAL_REGEX.test(value);
                        }
                    )
            });
        }
        return {
            ...acc,
            [p.name]: schema.required(translations.application!.validations.required)
        };
    }, {}) : {};
};

export const validationSchema = (
    translations: Partial<Translations>,
    templates: FormattedTemplate[] | null,
    currentStep: string
) => {
    return Yup.object().shape({
        name:
            Yup
                .string()
                .required(translations.application!.validations.required)
                .matches(/^(?!\s*$).+/, translations.application!.validations.required)
                .min(1, translations.application!.validations.minLength)
                .max(MAX_NAME_LENGTH, translations.application!.validations.maxLength.replace('__length__', MAX_NAME_LENGTH.toString()))
                .matches(/^[a-zA-Z]/, translations.badges!.badgeNameMustStartWithLetter)
        ,
        templateId:
            Yup
                .number()
                .required(translations.application!.validations.required).min(0, translations.application!.validations.required),
        location: Yup.string().when('templateId', {
            is: (templateId: number) => templateId && templateId > 0,
            then: (schema) => schema.required(translations.application!.validations.required),
            otherwise: (schema) => schema.notRequired()
        }),
        properties:
            Yup
                .string()
                .when(['templateId'], (templateId, schema) => {
                    const template = templates?.find(t => t.id === templateId[0]);
                    return Yup
                        .object()
                        .shape(getPropertyValidations(translations, schema, template));
                }),
        labelType: currentStep === Step.BEHAVIOR_STEP
            ? Yup.string().when('templateId', {
                is: (templateId: string) => templates?.find(t => t.id === Number(templateId))?.labelConfig.enabled,
                then: (schema) => schema.required(translations.application!.validations.required),
                otherwise: (schema) => schema.notRequired()
            })
            : Yup.string().notRequired(),
        labelValue: currentStep === Step.BEHAVIOR_STEP
            ? Yup.string().when('templateId', {
                is: (templateId: string) => templates?.find(t => t.id === Number(templateId))?.labelConfig.enabled,
                then: (schema) => schema
                    .required(translations.application!.validations.required)
                    .max(MAX_LABEL_VALUE_LENGTH,
                        translations.application!.validations.maxLength.replace('__length__', MAX_LABEL_VALUE_LENGTH.toString())),
                otherwise: (schema) => schema.notRequired()
            })
            : Yup.string().notRequired(),
        rules: currentStep === Step.BEHAVIOR_STEP
            ? Yup.object().shape({
                rules: Yup.array().of(
                    Yup.object({
                        field: Yup.string().required(translations.application!.validations.required).min(1, translations.application!.validations.required),
                        relationalOperator: Yup.string().when('field', {
                            is: (field: string) => field && field.length > 0 && needsValue(field),
                            then: (schema) => schema.required(translations.application!.validations.required),
                            otherwise: (schema) => schema.notRequired()
                        }).min(1, translations.application!.validations.required),
                        values: Yup.array().when('relationalOperator', {
                            is: (relationalOperator: string) => relationalOperator && relationalOperator.length > 0 && needsValue(relationalOperator),
                            then: (schema) => schema
                                .required(translations.application!.validations.required)
                                .min(1, translations.application!.validations.required)
                                .of(
                                    Yup.string()
                                        .max(255, translations.application!.validations.maxLength.replace('__length__', '255'))
                                        .test('no-trailing-space', translations.application!.validations.noLeadingTrailingSpace, value => {
                                            return value === value?.trim();
                                        })
                                ),
                            otherwise: (schema) => schema.notRequired()
                        }).of(Yup.mixed())
                    }))
            })
            : Yup.object().nullable(),
    });
};
