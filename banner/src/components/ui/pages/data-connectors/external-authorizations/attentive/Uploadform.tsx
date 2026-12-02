import { Form, Formik } from 'formik';
import { AxiosError } from '@/services/api/http/types';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import ItemList from '@/components/ui/common/item-list/Index';
import { FileUploadStatus } from '@/enums/file-upload-status';
import { ProcessedError } from '@/store/responseHandling/action';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import Typography from '@/components/ui/common/elements/layout/Typography';
import FormHelperText from '@/components/ui/common/elements/form/FormHelperText';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import UploadFileButton from '@/components/ui/common/elements/input/Button/UploadFileButton';
import ScrollToFormValidationError from '@/components/ui/common/scroll-to-form-validation-error/Index';
import { setUploadFormAction, externalAuthProviderImportCSVAction } from '@/store/external-authorizations/personalization-action';
import { validationSchema } from '@/components/ui/pages/data-connectors/external-authorizations/attentive/file-upload-validation-schema';
import { ChooseFileBox, CSVFormatBox, FileFormatList, FormTypography } from '@/components/ui/pages/data-connectors/external-authorizations/attentive/styles/UploadForm.style';

const UploadForm: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { providers, uploadFormState } = useAppSelector((state: RootState) => state.externalAuthorizationsState);

    const handleClose = () => appDispatch(setUploadFormAction({ type: 'CLOSE_FORM' }));

    const handleSubmit = async (values: { csvFile: File }) => {
        try {
            const { csvFile } = values;
            appDispatch(setUploadFormAction({ type: 'SET_FILE_UPLOAD_STATUS', uploadStatus: FileUploadStatus.PROGRESS }));
            await appDispatch(externalAuthProviderImportCSVAction(providers[ExternalConnectorTypes.ATTENTIVE]?.authId ?? 0, csvFile));
            handleClose();
        } catch (err) {
            const { error } = err as ProcessedError;
            if ((error as AxiosError).code === 'ERR_NETWORK') {
                return appDispatch(setUploadFormAction({
                    type: 'SET_FILE_UPLOAD_STATUS',
                    uploadStatus: FileUploadStatus.NETWORK_ERROR
                }));
            }
            handleClose();
        }
    };

    const initialValues: { csvFile: File } = {
        csvFile: new File([], '', { type: 'text/csv' }),
    };

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations)}
            onSubmit={handleSubmit}
        >
            {({ setFieldValue, errors, values }) => (
                <Form data-automationtestid='form'>
                    <ScrollToFormValidationError />
                    {/* Dialog Body */}
                    <Box data-dialog='body'>
                        <FormTypography>
                            <span>
                                {translations.attentive!.attentiveCSVRecordsDialogSubtitle}
                            </span>
                        </FormTypography>
                        <CSVFormatBox>
                            <Box>
                                <FileFormatList>
                                    <ItemList
                                        title={translations.attentive!.attentiveCSVRecordsDialogInstructionsTitle}
                                        items={[translations.attentive!.attentiveCSVRecordsDialogInstructionsSubTitle1, translations.attentive!.attentiveCSVRecordsDialogInstructionsSubTitle2]} />
                                </FileFormatList>
                            </Box>
                        </CSVFormatBox>
                        <ChooseFileBox>
                            <Box>
                                <UploadFileButton
                                    variant='contained'
                                    startIcon={<Icons.UploadOutlined />}
                                    fileName='csvFile'
                                    fileTypeAccepts='.csv'
                                    onFileChange={(e) => {
                                        setFieldValue('csvFile', e.currentTarget.files?.[0]);
                                        e.currentTarget.value = '';
                                    }}>
                                    {translations.attentive!.uploadFormFileUploadCsvButtonLabel}
                                </UploadFileButton>
                                <Typography> {values && values.csvFile && values.csvFile.name ?
                                    values.csvFile.name : translations.attentive!.uploadFormFileUploadCsvButtonNoFileLabel}
                                </Typography>
                            </Box>
                            {errors.csvFile && typeof errors.csvFile === 'string' && (
                                // We need to have className='Mui-error' then only scroll will trigger onsubmit 
                                <FormHelperText className='Mui-error'>{errors.csvFile}</FormHelperText>
                            )}
                        </ChooseFileBox>
                    </Box>
                    {/* Dialog Action */}
                    <Box data-dialog="action">
                        <Button
                            disabled={uploadFormState.fileUploadStatus === FileUploadStatus.PROGRESS}
                            variant='outlined'
                            onClick={handleClose}
                            data-automationtestid='form-discardbutton'
                        >
                            {translations.attentive!.uploadFormDiscardButtonLabel}
                        </Button>
                        <SubmitButton
                            isSaving={uploadFormState.fileUploadStatus === FileUploadStatus.PROGRESS}
                            data-automationtestid='form-savebutton'
                        >
                            <Box>{translations.attentive!.uploadFormSubmitButtonLabel}</Box>
                        </SubmitButton>
                    </Box>
                </Form>
            )}
        </Formik>
    );
};

export default UploadForm;
