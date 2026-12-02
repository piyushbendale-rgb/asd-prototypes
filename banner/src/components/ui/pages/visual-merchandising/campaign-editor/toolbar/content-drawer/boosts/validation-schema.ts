import * as Yup from 'yup';

export const validationSchema = (translations: any, globalBoostsExist: boolean) =>
    Yup.object().shape({
        boosts: Yup.array()
            .of(
                Yup.object().shape({
                    // Sub-sort and "is sorted" rules have an empty operator and a direction instead
                    operator: Yup.string().when('direction', {
                        is: (direction: string) => direction !== 'asc' && direction !== 'desc',
                        then: (schema) => schema.required(translations.application!.validations.required),
                        otherwise: (schema) => schema.notRequired(),
                    }),
                    operand: Yup.lazy((_value, context) => {
                        const op = context?.parent?.operator;
                        const direction = context?.parent?.direction;

                        if (direction === 'desc' || direction === 'asc') {
                            return Yup.mixed().notRequired();
                        }

                        if (op === '=' || op === '!=') {
                            return Yup.array()
                                .of(Yup.string().required(translations.application!.validations.required))
                                .required(translations.application!.validations.required)
                                .min(1, translations.application!.validations.required);
                        }

                        if (op === 'contains') {
                            return Yup.string()
                                .required(translations.application!.validations.required)
                                .test(
                                    'contains-valid-characters',
                                    translations.campaignEditor!.invalidContainsBoostsOperand,
                                    (value) => value === null || /[\p{L}\p{N}]/u.test(value)
                                );
                        }

                        return Yup.mixed().test(
                            'is-string-or-number',
                            translations.application!.validations.required,
                            (val) =>
                                typeof val === 'number' ||
                                (Array.isArray(val) && val.length === 0)
                        );
                    }),
                })
            )
            .test(
                'max-contains-operators',
                translations.campaignEditor!.invalidContainsBoostsNote,
                (boosts) => {
                    if (!boosts) return true;
                    const containsCount = boosts.filter((boost) => boost?.operator === 'contains').length;
                    return containsCount <= 2;
                }
            )
            .when([], {
                is: () => globalBoostsExist, //In SMC, if global campaign has boosts, then the boosts is required. If not, then it is not required.
                then: (schema) =>
                    schema
                        .required(translations.application.validations.required)
                        .min(1, translations.application.validations.required),
                otherwise: (schema) => schema.notRequired(),
            }),
    });

