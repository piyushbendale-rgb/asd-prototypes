import dayjs from 'dayjs';
import * as Yup from 'yup';
import { BannerContent, SaveBanner } from '@/models/Banner';
import { Translations } from '@/store/translations/translation-types';

export const MAX_NAME_LENGTH = 60;

// The form always holds a mobile version; hasMobile says whether it's saved (off: mobile = null).
// Status is one choice in the form and two flags when saved (draft, enabled): see toStatus / fromStatus.
export type BannerFormStatus = 'draft' | 'enabled' | 'disabled';

export type BannerFormData = Omit<SaveBanner, 'mobile' | 'draft' | 'enabled'> & {
    status: BannerFormStatus;
    hasMobile: boolean;
    mobile: BannerContent;
};

export const toStatus = ({ draft, enabled }: { draft: boolean; enabled: boolean }): BannerFormStatus =>
    (draft ? 'draft' : (enabled ? 'enabled' : 'disabled'));

export const fromStatus = (status: BannerFormStatus) => ({ draft: status === 'draft', enabled: status === 'enabled' });

// Same rules as a campaign banner (campaign-editor banner/validation-schema): image needs src, title and alt;
// video needs src and title. A library banner also needs its HTML, since an empty banner can't be reused.
const contentSchema = (translations: Partial<Translations>) => {
    const required = translations.application!.validations.required;
    const requiredText = (message: string) => Yup.string().trim().required(message);
    return Yup.object({
        type: Yup.string().required(),
        src: Yup.string().when('type', {
            is: (type: string) => type === 'image' || type === 'video',
            then: () => requiredText(required),
        }),
        title: Yup.string().when('type', {
            is: (type: string) => type === 'image' || type === 'video',
            then: () => requiredText(required),
        }),
        alt: Yup.string().when('type', {
            is: 'image',
            then: () => requiredText(required),
        }),
        html: Yup.string().when('type', {
            is: 'html',
            then: () => requiredText(translations.banners!.formHtmlRequired),
        }),
    });
};

export const validationSchema = (translations: Partial<Translations>) => {
    const validations = translations.application!.validations;
    return Yup.object({
        name: Yup.string()
            .required(validations.required)
            .matches(/^(?!\s*$).+/, validations.required)
            .max(MAX_NAME_LENGTH, validations.maxLength.replace('__length__', MAX_NAME_LENGTH.toString())),
        desktop: contentSchema(translations),
        mobile: Yup.object().when('hasMobile', {
            is: true,
            then: () => contentSchema(translations),
        }),
        placements: Yup.array().min(1, translations.banners!.formPlacementRequired).max(1),
        endAt: Yup.string().nullable().test(
            'end-after-start',
            translations.banners!.formScheduleEndBeforeStart,
            function (endAt) {
                const { startAt } = this.parent as BannerFormData;
                if (!endAt) return true;
                return dayjs(endAt).isAfter(startAt ? dayjs(startAt) : dayjs());
            }
        ),
    });
};
