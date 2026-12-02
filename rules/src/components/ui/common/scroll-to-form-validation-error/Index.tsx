import { useEffect } from 'react';
import { useFormikContext } from 'formik';

/**
 * ScrollToError Component
 * 
 * This component automatically scrolls to the first form field with a validation error 
 * when the form is submitted. It listens for the form's submission state and navigates 
 * smoothly to the first detected error field to enhance user experience.
 */

const ScrollToFormValidationError = () => {
    const formik = useFormikContext();
    const submitting = formik?.isSubmitting;

    useEffect(() => {
        const errorElement = document.querySelector('.Mui-error');

        if (!errorElement) return;

        const target = errorElement.parentElement ?? errorElement;
        const rect = target.getBoundingClientRect();
        const isInView = rect.top >= 100 && rect.bottom <= 100;
        if (!isInView) {
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, [submitting]);

    return null;
};

export default ScrollToFormValidationError;
