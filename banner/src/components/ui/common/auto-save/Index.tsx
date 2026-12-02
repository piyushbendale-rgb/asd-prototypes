import isEqual from 'lodash/isEqual';
import debounce from 'lodash/debounce';
import { useEffect, useRef } from 'react';
import { useFormikContext, FormikErrors, FormikTouched } from 'formik';

/**
 * Auto-saves the form on value/error changes using debounce.
 * Prevents redundant saves and ensures the latest state is submitted on unmount.
 * The final useEffect intentionally has an empty dependency array 
 * because debouncedSubmit is stable and doesn't change across renders.
 */

// eslint-disable-next-line comma-spacing
const createDebouncedSubmit = <T,>(
    handleSubmit: (_values: T) => void,
    prevErrorsRef: React.MutableRefObject<FormikErrors<T>>,
    prevValuesRef: React.MutableRefObject<T>,
    prevTouchedRef: React.MutableRefObject<FormikTouched<T>>,
    handleErrors?: (_errors: FormikErrors<T>, _touched: FormikTouched<T>) => void,
) => {
    return debounce((latestValues: T, latestErrors: FormikErrors<T>, latestTouched: FormikTouched<T>) => {
        const errorsChanged = !isEqual(latestErrors, prevErrorsRef.current);
        const touchedChanged = !isEqual(latestTouched, prevTouchedRef.current);
        const valuesChanged = !isEqual(latestValues, prevValuesRef.current);

        if (errorsChanged && touchedChanged) {
            let hasError = false;
            for (const field of Object.keys(latestTouched)) {
                if ((latestErrors as Record<string, string | string[] | undefined>)[field]) {
                    hasError = true;

                    handleErrors?.(latestErrors, latestTouched);
                    break;
                }
            }

            if (!hasError) {
                handleErrors?.({}, {});
            }

            prevErrorsRef.current = latestErrors;

        }

        if (valuesChanged) {
            handleSubmit(latestValues);
            prevValuesRef.current = latestValues;
        }
    }, 300);
};

// eslint-disable-next-line comma-spacing
export const AutoSave = <T,>(
    {
        handleSubmit,
        handleErrors,
        validateAllFields,
        resetState,
    }: {
        handleSubmit: (_values: any) => void;
        handleErrors?: (_errors: FormikErrors<T>, _touched: FormikTouched<T>) => void;
        validateAllFields: boolean,
        resetState: boolean
    }
) => {
    const { values, errors, touched, setFieldTouched, validateForm, resetForm } = useFormikContext<T>();

    const prevErrorsRef = useRef<FormikErrors<T>>({});
    const prevTouchedRef = useRef<FormikTouched<T>>({});
    const prevValuesRef = useRef<T>(values);
    const latestValuesRef = useRef<T>(values);
    const hasValidatedOnce = useRef(false);

    const debouncedSubmit = useRef(
        createDebouncedSubmit(
            handleSubmit,
            prevErrorsRef,
            prevValuesRef,
            prevTouchedRef,
            handleErrors)
    ).current;

    useEffect(() => {
        debouncedSubmit(values, errors, touched);
        latestValuesRef.current = values;

        if (resetState) {
            resetForm();
            prevErrorsRef.current = {};
            prevTouchedRef.current = {};
            handleErrors?.({}, {});
            hasValidatedOnce.current = false; // reset the flag
            return;
        }

        if (validateAllFields && !hasValidatedOnce.current) {
            hasValidatedOnce.current = true;
            const updatedTouched = { ...touched };

            validateForm().then((validationErrors) => {
                Object.keys(validationErrors).forEach((field) => {
                    if (!updatedTouched[field as keyof T]) {
                        setFieldTouched(field, true, true);
                        updatedTouched[field as keyof T] = true as any;
                    }
                });

                handleErrors?.(validationErrors, updatedTouched);
            });
        }

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [values, errors, debouncedSubmit, touched, resetState, validateAllFields]);

    useEffect(() => {
        const prevValues = prevValuesRef.current;
        return () => {
            debouncedSubmit.flush();
            if (!isEqual(latestValuesRef.current, prevValues)) {
                handleSubmit(latestValuesRef.current);
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return null;
};
