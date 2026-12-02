import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) =>
    Yup.object().shape({
        hardSortBoosts: Yup.array().of(
            Yup.object().shape({
                field: Yup.string()
                    .required(translations.application!.validations.required),
                operand: Yup.mixed().when('operator', {
                    is: (op: string) => ['<', '>'].includes(op),
                    then: () =>
                        Yup.array()
                            .of(
                                Yup.number()
                                    .typeError(translations.application!.validations.required)
                            )
                            .required(translations.application!.validations.required),
                    otherwise: () =>
                        Yup.array()
                            .nullable()
                            .defined()
                            .of(
                                Yup.string()
                                    .trim()
                                    .required(translations.application!.validations.required)
                            )
                            .min(1, translations.application!.validations.required),
                }),
            })
        ),
        hardSortTieBreaker: Yup.array().of(
            Yup.object().shape({
                field: Yup.string()
                    .required(translations.application!.validations.required),
            })
        ),
    });
