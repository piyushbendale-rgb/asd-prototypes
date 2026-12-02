import { UrlObject } from 'url';
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { Form, Formik, FormikConfig, FormikValues, FormikProps } from 'formik';
import FormEditedTracker from '@/components/ui/common/form-edited-tracker/Index';
import ScrollToFormValidationError from '@/components/ui/common/scroll-to-form-validation-error/Index';
import DiscardConfirmationActionDialog from '@/components/ui/common/discard-confirmation-action-dialog/Index';

const PageForm = <Values extends FormikValues = FormikValues>(
    {
        children,
        enableHandleFormEdited = true,
        formEdited,
        DiscardConfirmationOpenDialog,
        DiscardConfirmationCancelAction,
        DiscardConfirmationConfirmAction,
        DiscardConfirmationText,
        DiscardConfirmationTitle,
        DiscardConfirmationAgreeText,
        DiscardConfirmationDisagreeText,
        ...props
    }: {
        children: (_props: FormikProps<Values>) => React.ReactNode;
        enableHandleFormEdited?: boolean,
        formEdited: (_isChangeTracked: boolean) => void;
        DiscardConfirmationOpenDialog: boolean;
        DiscardConfirmationCancelAction: () => void;
        DiscardConfirmationConfirmAction: () => void;
        DiscardConfirmationText: string;
        DiscardConfirmationTitle: string;
        DiscardConfirmationAgreeText: string;
        DiscardConfirmationDisagreeText: string;
    }
        & FormikConfig<Values>
) => {
    const router = useRouter();
    const [pendingUrl, setPendingUrl] = useState<string | UrlObject | null>(null);
    const [isWarned, setWarned] = useState(false);

    return (
        <Formik {...props}>
            {(formikProps) => {
                const { resetForm } = formikProps;
                return (
                    <Form data-automationtestid="form" style={{ width: '100%' }}>
                        <FormEditedTracker
                            formEdited={formEdited}
                            enableHandleFormEdited={enableHandleFormEdited}
                            isWarned={isWarned}
                            onAttemptNavigate={(url: string | UrlObject) => setPendingUrl(url)}
                        />
                        <ScrollToFormValidationError />
                        {children(formikProps)}
                        <DiscardConfirmationActionDialog
                            openDialog={DiscardConfirmationOpenDialog || pendingUrl !== null}
                            handleClose={() => {
                                setPendingUrl(null);
                                DiscardConfirmationCancelAction();
                            }}
                            handleAction={() => {
                                if (pendingUrl) {
                                    setWarned(true);
                                    router.push(pendingUrl);
                                }
                                else {
                                    resetForm();
                                    DiscardConfirmationConfirmAction();
                                }
                            }}
                            confirmationText={DiscardConfirmationText}
                            title={DiscardConfirmationTitle}
                            agreeText={DiscardConfirmationAgreeText}
                            disagreeText={DiscardConfirmationDisagreeText}
                        />
                    </Form>
                );
            }}
        </Formik>
    );
};

export default PageForm;
