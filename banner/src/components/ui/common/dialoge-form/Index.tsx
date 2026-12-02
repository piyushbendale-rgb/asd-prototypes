import React from 'react';
import { Form, Formik, FormikConfig, FormikValues, FormikProps } from 'formik';
import FormEditedTracker from '@/components/ui/common/form-edited-tracker/Index';
import ScrollToFormValidationError from '@/components/ui/common/scroll-to-form-validation-error/Index';
import DiscardConfirmationActionDialog from '@/components/ui/common/discard-confirmation-action-dialog/Index';

const DialogForm = <Values extends FormikValues = FormikValues>(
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
    return (
        <Formik {...props}>
            {(formikProps) => (
                <Form data-automationtestid="form">
                    <FormEditedTracker
                        formEdited={formEdited}
                        enableHandleFormEdited={enableHandleFormEdited} />
                    <ScrollToFormValidationError />
                    {children(formikProps)}
                    <DiscardConfirmationActionDialog
                        openDialog={DiscardConfirmationOpenDialog}
                        handleClose={DiscardConfirmationCancelAction}
                        handleAction={DiscardConfirmationConfirmAction}
                        confirmationText={DiscardConfirmationText}
                        title={DiscardConfirmationTitle}
                        agreeText={DiscardConfirmationAgreeText}
                        disagreeText={DiscardConfirmationDisagreeText}
                    />
                </Form>
            )}
        </Formik>
    );
};

export default DialogForm;
