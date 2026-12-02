import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) =>
    Yup.object().shape({
        otp: Yup.string()
            .required(translations.application!.validations.required)
            .length(6, translations.signIn!.mfaVerificationOtpMustBeSixDigits)
    });
