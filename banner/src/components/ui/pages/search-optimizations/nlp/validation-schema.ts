import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) =>
    Yup.object().shape({
        selectedField: Yup.lazy((value, context) => {
            const { selectedCardIndex } = context.parent;
            // Only validate selectedField if selectedCardIndex is 1
            if (selectedCardIndex === 1) {
                return Yup.object({
                    label: Yup.string().required(translations.application!.validations.required),
                    id: Yup.string().required(translations.application!.validations.required)
                })
                    .required(translations.application!.validations.required)
                    .test(
                        'is-not-null',
                        translations.application!.validations.required,
                        value => value !== null
                    );
            }
            // If selectedCardIndex is not 1, allow selectedField to be null or valid
            return Yup.object({
                label: Yup.string(),
                id: Yup.string()
            }).nullable();
        }),
        selectedCardIndex: Yup.number().nullable()
    });
