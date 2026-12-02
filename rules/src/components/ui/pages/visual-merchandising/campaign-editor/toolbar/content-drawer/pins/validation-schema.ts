import * as Yup from 'yup';

export const validationSchema = (translations: any) =>
    Yup.object().shape({
        unpinningRules: Yup.array()
            .of(
                Yup.object().shape({
                    field: Yup.string()
                        .required(translations.application!.validations.required),

                    operator: Yup.string()
                        .required(translations.application!.validations.required),

                    operand: Yup.array()
                        .of(Yup.string().required(translations.application!.validations.required))
                        .min(1, translations.application!.validations.required),
                })
            )
            .notRequired(),
    });
