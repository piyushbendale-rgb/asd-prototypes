import * as Yup from 'yup';

export const validationSchema = (translations: any) => Yup.object().shape({
    title: Yup.string()
        .required(translations.application!.validations.required)
        .max(65535, translations.application!.validations.maxLength.replace('__length__', '65535'))
        .matches(/^(?!\s*$).+/, translations.application!.validations.required)
});
