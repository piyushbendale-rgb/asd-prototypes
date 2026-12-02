import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) =>
    Yup.object().shape({
        credentials: Yup.object().shape({
            newUsername: Yup.string().required(
                translations.application!.validations.required
            ),
            newPassword: Yup.string().required(
                translations.application!.validations.required
            ),
        }),
        websites: Yup.array()
            .required(translations.application!.validations.required),
    });
