import React from 'react';
import { Form, Formik } from 'formik';
import Note from '@/components/ui/common/note/Index';
import { SynonymsType } from '@/enums/synonyms-type';
import { AxiosError } from '@/services/api/http/types';
import Icons from '@/components/ui/common/elements/Icons';
import { FileExportType } from '@/enums/file-export-type';
import Box from '@/components/ui/common/elements/layout/Box';
import ItemList from '@/components/ui/common/item-list/Index';
import { FileUploadStatus } from '@/enums/file-upload-status';
import { ProcessedError } from '@/store/responseHandling/action';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import FormHelperText from '@/components/ui/common/elements/form/FormHelperText';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import UploadFileButton from '@/components/ui/common/elements/input/Button/UploadFileButton';
import ScrollToFormValidationError from '@/components/ui/common/scroll-to-form-validation-error/Index';
import { createManySynonymsAction, downloadFileAction, setUploadFormAction } from '@/store/synonyms/action';
import { validationSchema } from '@/components/ui/pages/search-optimizations/synonyms/file-upload-validation-schema';
import { SampleUploadDataGrouped, SampleUploadDataOneWay } from '@/components/ui/pages/search-optimizations/synonyms/upload-file-sample-data';
import { ChooseFileBox, CSVFormatBox, FileFormatList, FormTypography } from '@/components/ui/pages/search-optimizations/synonyms/styles/UploadForm.style';

const UploadForm: React.FC<
    {
        synonymsType: string
    }
> = (
    {
        synonymsType,
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { uploadFormState } = useAppSelector((state: RootState) => state.synonymsState);

        const handleClose = () => appDispatch(setUploadFormAction({ type: 'CLOSE_FORM' }));

        const handleSubmit = async (values: { csvFile: File }) => {
            try {
                const { csvFile } = values;
                appDispatch(setUploadFormAction({ type: 'SET_FILE_UPLOAD_STATUS', uploadStatus: FileUploadStatus.PROGRESS }));
                const type = (synonymsType === SynonymsType.ONEWAY) ? SynonymsType.ONEWAY : SynonymsType.GROUPED;
                await appDispatch(createManySynonymsAction(csvFile, type));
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

        const downloadSampleFile = async () => {
            const fileName = synonymsType === SynonymsType.ONEWAY ? 'One-Way-Synonyms-Sample' : 'Grouped-Synonyms-Sample';
            const sampleData = synonymsType === SynonymsType.ONEWAY ? SampleUploadDataOneWay : SampleUploadDataGrouped;
            await appDispatch(downloadFileAction(fileName, FileExportType.CSV, synonymsType, sampleData));
        };

        const initialValues: { csvFile: File } = {
            csvFile: new File([], '', { type: 'text/csv' }),
        };

        const oneWayListItemTranslations = [
            translations.synonyms!.oneWaySynonymsUploadFormExampleCsvLeftSide,
            translations.synonyms!.oneWaySynonymsUploadFormExampleCsvRightSide,
            translations.synonyms!.oneWaySynonymsUploadFormExampleExampleCsvEnabledDisabled
        ];
        const groupedListItemTranslations = [
            translations.synonyms!.groupSynonymsUploadFormExampleCsvFormatTerms,
            translations.synonyms!.groupSynonymsUploadFormExampleCsvUrl
        ];

        return (
            <Formik
                initialValues={initialValues}
                validationSchema={() => validationSchema(translations, synonymsType)}
                onSubmit={handleSubmit}
            >
                {({ setFieldValue, errors, values }) => (
                    <Form data-automationtestid='form'>
                        <ScrollToFormValidationError />
                        {/* Dialog Body */}
                        <Box data-dialog='body'>
                            <Note>
                                <Typography>
                                    {translations.synonyms!.oneWaySynonymsUploadFormNote}
                                </Typography>
                            </Note>
                            <FormTypography>
                                <span>
                                    {synonymsType === SynonymsType.ONEWAY
                                        ? translations.synonyms!.oneWaySynonymsUploadFormInformation
                                        : translations.synonyms!.groupSynonymsUploadFormInformation
                                    }
                                </span>
                                <span>
                                    {synonymsType === SynonymsType.ONEWAY
                                        ? translations.synonyms!.oneWaySynonymsUploadFormDownloadReference
                                        : translations.synonyms!.groupSynonymsUploadFormDownloadReference
                                    }
                                </span>
                            </FormTypography>
                            <CSVFormatBox>
                                <Box>
                                    <FileFormatList>
                                        <ItemList
                                            title={translations.synonyms!.uploadFormExampleCsvFormatTitle}
                                            items={synonymsType === SynonymsType.ONEWAY ? oneWayListItemTranslations : groupedListItemTranslations} />
                                    </FileFormatList>
                                    <Box component={'pre'}>
                                        {synonymsType === SynonymsType.ONEWAY ? (
                                            translations.synonyms!.oneWaySynonymsUploadFormExampleStructure
                                        ) : (
                                            translations.synonyms!.groupSynonymsUploadFormExampleStructure
                                        )}
                                    </Box>
                                    <Button
                                        onClick={() => downloadSampleFile()}
                                        startIcon={<Icons.DownloadOutlined />}
                                        data-automationtestid='form-sample-download-button'
                                    >
                                        {translations.synonyms!.oneWaySynonymsUploadFormDownloadSampleCsvButtonLabel}
                                    </Button>
                                </Box>
                            </CSVFormatBox>
                            <ChooseFileBox>
                                <Box>
                                    <UploadFileButton
                                        variant="contained"
                                        startIcon={<Icons.UploadOutlined />}
                                        fileName='csvFile'
                                        fileTypeAccepts='.csv'
                                        onFileChange={(e) => {
                                            setFieldValue('csvFile', e.currentTarget.files?.[0]);
                                            e.currentTarget.value = '';
                                        }}
                                    >
                                        {translations.synonyms!.uploadFormFileUploadCsvButtonLabel}
                                    </UploadFileButton>

                                    <Typography> {values && values.csvFile && values.csvFile.name ?
                                        values.csvFile.name : translations.synonyms!.uploadFormFileUploadCsvButtonNoFileLabel}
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
                                variant="outlined"
                                onClick={handleClose}
                                data-automationtestid='form-discardbutton'
                            >
                                {translations.synonyms!.oneWaySynonymsUploadFormDiscardButtonLabel}
                            </Button>
                            <SubmitButton
                                isSaving={uploadFormState.fileUploadStatus === FileUploadStatus.PROGRESS}
                                data-automationtestid='form-savebutton'
                            >
                                <Box>
                                    {SynonymsType.ONEWAY === synonymsType
                                        ? translations.synonyms!.oneWaySynonymsUploadFormUploadButtonLabel
                                        : translations.synonyms!.groupedSynonymsUploadFormUploadButtonLabel}
                                </Box>
                            </SubmitButton>
                        </Box>
                    </Form>
                )}
            </Formik>
        );
    };

export default UploadForm;
