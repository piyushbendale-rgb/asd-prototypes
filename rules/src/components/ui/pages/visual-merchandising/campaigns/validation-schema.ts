import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    name: Yup.string()
        .required(translations.application!.validations.required)
        .max(65535, translations.application!.validations.maxLength.replace('__length__', '65535'))
        .matches(/^(?!\s*$).+/, translations.application!.validations.required)
});
