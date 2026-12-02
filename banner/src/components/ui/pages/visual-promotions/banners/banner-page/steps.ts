import { FormikErrors, FormikProps, FormikTouched } from 'formik';
import { BannerFormData } from '@/components/ui/pages/visual-promotions/banners/validation-schema';

// The banner page's wizard: Details (name, status, schedule, Where It Fits), Content, then Campaigns.
export type BannerStep = 'details' | 'content' | 'campaigns';

export const BANNER_STEPS: Array<BannerStep> = ['details', 'content', 'campaigns'];

// Steps that can be left as they are: a banner with no campaigns is fine.
export const OPTIONAL_STEPS: Array<BannerStep> = ['campaigns'];

// Which form fields each step holds, to validate a step before moving on and to open the first step with an error.
const STEP_FIELDS: Record<BannerStep, Array<keyof BannerFormData>> = {
    details: ['name', 'status', 'startAt', 'endAt', 'placements', 'inlineSize'],
    content: ['desktop', 'mobile', 'hasMobile'],
    campaigns: ['campaigns'],
};

export const stepHasErrors = (step: BannerStep, errors: FormikErrors<BannerFormData>) =>
    STEP_FIELDS[step].some((field) => Boolean(errors[field]));

export const firstStepWithErrors = (errors: FormikErrors<BannerFormData>) =>
    BANNER_STEPS.find((step) => stepHasErrors(step, errors)) ?? null;

// Marks every field of a step touched (so its errors show), validates, and says whether the step is fine.
export const validateStep = async (step: BannerStep, formik: FormikProps<BannerFormData>) => {
    const touched: FormikTouched<BannerFormData> = { ...formik.touched };
    STEP_FIELDS[step].forEach((field) => {
        const value = formik.values[field];
        // Nested content needs each of its fields marked, not just the object.
        (touched as Record<string, unknown>)[field] = value && typeof value === 'object' && !Array.isArray(value)
            ? Object.fromEntries(Object.keys(value).map((key) => [key, true]))
            : true;
    });
    await formik.setTouched(touched, false);
    const errors = await formik.validateForm();
    return !stepHasErrors(step, errors);
};
