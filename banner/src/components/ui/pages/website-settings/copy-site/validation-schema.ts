import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const TrackJobValidationSchema = (translations: Partial<Translations>) => Yup.object().shape({
    jobId: Yup.string()
        .required(translations.application!.validations.required)
});
