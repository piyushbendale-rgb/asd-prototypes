import React, { createContext, useContext, useMemo, useRef, useState } from 'react';
import { FormikProps } from 'formik';
import { BannerFormData } from '@/components/ui/pages/visual-promotions/banners/validation-schema';
import { BannerStep } from '@/components/ui/pages/visual-promotions/banners/banner-page/steps';

// The page header and the stepper sit outside the form, so they reach it through this: the form registers itself
// (formikRef, via Formik's innerRef) and says whether it is saving or blocked; the stepper and the form share the step.
type FormStatus = { ready: boolean; isSaving: boolean; disabled: boolean };

type BannerPageContextValue = {
    formikRef: React.RefObject<FormikProps<BannerFormData> | null>;
    status: FormStatus;
    setStatus: React.Dispatch<React.SetStateAction<FormStatus>>;
    step: BannerStep;
    setStep: React.Dispatch<React.SetStateAction<BannerStep>>;
};

const BannerPageContext = createContext<BannerPageContextValue | null>(null);

export const BannerPageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const formikRef = useRef<FormikProps<BannerFormData> | null>(null);
    const [status, setStatus] = useState<FormStatus>({ ready: false, isSaving: false, disabled: false });
    const [step, setStep] = useState<BannerStep>('details');
    const value = useMemo(() => ({ formikRef, status, setStatus, step, setStep }), [status, step]);
    return <BannerPageContext.Provider value={value}>{children}</BannerPageContext.Provider>;
};

export const useBannerPage = () => {
    const context = useContext(BannerPageContext);
    if (!context) throw new Error('useBannerPage must be used inside BannerPageProvider');
    return context;
};
