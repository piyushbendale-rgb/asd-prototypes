import { FormikErrors, FormikTouched } from 'formik';
import { BannerFormData } from '@/components/ui/pages/visual-promotions/banners/validation-schema';

export type Device = 'desktop' | 'mobile';

// The Formik props every section of the banner page takes.
export type SectionProps = {
    values: BannerFormData;
    errors: FormikErrors<BannerFormData>;
    touched: FormikTouched<BannerFormData>;
    setFieldValue: (_field: string, _value: any, _shouldValidate?: boolean) => Promise<void | FormikErrors<BannerFormData>>;
    setFieldTouched: (_field: string, _isTouched?: boolean, _shouldValidate?: boolean) => Promise<void | FormikErrors<BannerFormData>>;
};
