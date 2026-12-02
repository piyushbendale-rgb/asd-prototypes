import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    name: Yup.string()
        .required(translations.application!.validations.required)
        .max(64, translations.application!.validations.maxLength.replace('__length__', '64')),
    domainName: Yup.string()
        .required(translations.application!.validations.required)
        .max(64, translations.application!.validations.maxLength.replace('__length__', '64')),
    platform: Yup.string()
        .required(translations.application!.validations.required),
    priorityType: Yup.string()
        .required(translations.application!.validations.required),
    currencyCode: Yup.string()
        .required(translations.application!.validations.required),
    industry: Yup.array()
        .min(1, translations.application!.validations.required)
        .test(
            'industry-char-limit',
            translations.application!.validations.maxLength.replace('__length__', '255'),
            (value) => {
                if (!value || value.length === 0) return true;

                const totalChars = value
                    .map(item => item.label)
                    .join('')
                    .length;

                return totalChars <= 255;
            }
        )
        .of(
            Yup.object().shape({
                id: Yup.string().required(),
                label: Yup.string().required(),
            })
        )
});
