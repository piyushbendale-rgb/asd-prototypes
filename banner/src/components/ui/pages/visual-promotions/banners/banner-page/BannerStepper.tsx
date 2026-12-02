import React from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Step from '@/components/ui/common/elements/navigation/Stepper/Step';
import StepButton from '@/components/ui/common/elements/navigation/Stepper/StepButton';
import { useBannerPage } from '@/components/ui/pages/visual-promotions/banners/banner-page/BannerPageContext';
import { BANNER_STEPS, OPTIONAL_STEPS, firstStepWithErrors, validateStep } from '@/components/ui/pages/visual-promotions/banners/banner-page/steps';
import { BANNERS_PATH } from '@/components/ui/pages/visual-promotions/banners/banner-page/BannerPageForm';
import { StepActions, StepperBar, Stepper } from '@/components/ui/pages/visual-promotions/banners/banner-page/styles/BannerStepper.style';

// Below the page header: the steps (Details, Content, Campaigns) on the left, and on the right Cancel, Back and Next,
// or Create / Save Banner on the last step. Any step can be opened from the stepper. Hidden until the form is on
// the page. Leaving with unsaved changes still asks to discard them (PageForm watches the route change).
const BannerStepper: React.FC<{ mode: 'create' | 'edit' }> = ({ mode }) => {
    const router = useRouter();
    const { translations } = useTranslation();
    const t = translations.banners!;
    const { formikRef, step, setStep, status: { ready, isSaving, disabled } } = useBannerPage();

    if (!ready) return null;
    const active = BANNER_STEPS.indexOf(step);
    const isLast = active === BANNER_STEPS.length - 1;

    const goTo = (index: number) => {
        setStep(BANNER_STEPS[index]);
        window.scrollTo({ top: 0 });
    };

    // Move on once this step's fields are fine; otherwise its errors show.
    const next = async () => {
        if (formikRef.current && await validateStep(step, formikRef.current)) goTo(active + 1);
    };

    // The form is elsewhere on the page, so this submits through Formik, which validates the whole banner first.
    // If a step that isn't showing has a problem, open it.
    const submit = async () => {
        const formik = formikRef.current;
        if (!formik) return;
        await formik.submitForm();
        const broken = firstStepWithErrors(await formik.validateForm());
        if (broken) setStep(broken);
    };

    return (
        <StepperBar>
            <Stepper
                nonLinear
                activeStep={active}
                connector={<Icons.ChevronRight aria-hidden='true' />}
                data-automationtestid='banner-stepper'
            >
                {BANNER_STEPS.map((key, index) => (
                    <Step key={key} completed={index < active}>
                        <StepButton
                            onClick={() => setStep(key)}
                            data-automationtestid={`banner-step-${key}`}
                        >
                            {t[`step-${key}`]}
                            {OPTIONAL_STEPS.includes(key) && ` ${t.stepOptionalLabel}`}
                        </StepButton>
                    </Step>
                ))}
            </Stepper>
            <StepActions>
                <Button
                    variant='text'
                    disabled={isSaving}
                    onClick={() => router.push(BANNERS_PATH)}
                    data-automationtestid='form-cancelbutton'
                >
                    {t.formCancelLabel}
                </Button>
                {active > 0 && (
                    <Button
                        variant='outlined'
                        disabled={isSaving}
                        onClick={() => goTo(active - 1)}
                        data-automationtestid='form-backbutton'
                    >
                        {t.stepBackLabel}
                    </Button>
                )}
                {isLast ? (
                    <SubmitButton
                        isSaving={isSaving}
                        disabled={disabled}
                        onClick={submit}
                        data-automationtestid='form-savebutton'
                    >
                        {mode === 'edit' ? t.formSaveLabel : t.formCreateLabel}
                    </SubmitButton>
                ) : (
                    <Button
                        variant='contained'
                        onClick={next}
                        data-automationtestid='form-nextbutton'
                    >
                        {t.stepNextLabel}
                    </Button>
                )}
            </StepActions>
        </StepperBar>
    );
};

export default BannerStepper;
