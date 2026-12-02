import * as Yup from 'yup';
import CopySiteStep from '@/enums/copy-site';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (
    translations: Partial<Translations>,
    isCreateNewWebsite: boolean,
    currentStep: CopySiteStep
) => {
    switch (currentStep) {
        case CopySiteStep.SITE_SELECTION:
            return Yup.object({
                sourceSiteId: Yup.string().required(translations.application!.validations.required),
                ...(isCreateNewWebsite
                    ? {
                        newWebsiteData: Yup.object({
                            domainName: Yup.string().required(translations.application!.validations.required)
                        })
                    }
                    : {
                        targetSiteId: Yup.string().required(
                            translations.application!.validations.required
                        ),
                    }),
            });

        case CopySiteStep.WEBISTECONFIGURATION:
            return Yup.object({
                newWebsiteData: Yup.object({
                    domainName: isCreateNewWebsite
                        ? Yup.string().required(translations.application!.validations.required)
                        : Yup.string().notRequired(),

                    platform: isCreateNewWebsite
                        ? Yup.string().required(translations.application!.validations.required)
                        : Yup.string().notRequired(),

                    implementationType: isCreateNewWebsite
                        ? Yup.string()
                            .required(translations.application!.validations.required)
                            .test(
                                'is-valid-array',
                                translations.application!.validations.required,
                                (value) => {
                                    if (!value) return false;

                                    try {
                                        const parsed = JSON.parse(value);
                                        return Array.isArray(parsed) && parsed.length > 0;
                                    } catch (e) {
                                        return false;
                                    }
                                })
                        : Yup.string().notRequired(),

                    clusters: isCreateNewWebsite
                        ? Yup.array().min(1, translations.application!.validations.required)
                        : Yup.array().notRequired(),
                }),
            });

        default:
            return Yup.object();
    }
};
