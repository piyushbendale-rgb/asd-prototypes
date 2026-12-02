import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) =>
    Yup.object().shape({
        selectedClusterDesignationIds: Yup.array()
            .of(Yup.number())
            .min(1, translations.application!.validations.validCluster),
    });
