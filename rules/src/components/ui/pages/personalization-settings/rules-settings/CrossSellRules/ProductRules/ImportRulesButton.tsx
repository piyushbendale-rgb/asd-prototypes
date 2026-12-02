import { Formik, Form } from 'formik';
import React, { useState } from 'react';
import { AxiosError } from '@/services/api/http/types';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { FileUploadStatus } from '@/enums/file-upload-status';
import { ProcessedError } from '@/store/responseHandling/action';
import { CSVImportModesTypes } from '@/enums/csv-import-modes-types';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import Typography from '@/components/ui/common/elements/layout/Typography';
import FormHelperText from '@/components/ui/common/elements/form/FormHelperText';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import UploadFileButton from '@/components/ui/common/elements/input/Button/UploadFileButton';
import ScrollToFormValidationError from '@/components/ui/common/scroll-to-form-validation-error/Index';
import { importCrossSellProductRulesAction, setCrossSellProductRulesUploadAction } from '@/store/personalization-settings-cross-sell-product-rules/action';
import { validationSchema } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/file-upload-validation-schema';
import { ChooseFileBox, StyledNote, Dialog, StyledIconButton, InfoContainer, InfoTitle, Container, ConfirmDialog } from '@/components/ui/pages/personalization-settings/rules-settings/SimilarRules/styles/ImportRulesButton.style';

const ImportRulesButton: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const { uploadFormState: { fileUploadStatus, openDialog }, crossSellProductRules } = useAppSelector((state: RootState) => state.personalizationSettingsCrossSellProductRulesState);
    const appDispatch = useAppDispatch();
    const [importModeDialogOpen, setImportModeDialogOpen] = useState(false);
    const [pendingCsvFile, setPendingCsvFile] = useState<File | null>(null);
    const [loadingMode, setLoadingMode] = useState<CSVImportModesTypes | null>(null);
    const [limitError, setLimitError] = useState('');

    const handleCSVImport = async (csvFile: File, importMode: CSVImportModesTypes) => {
        try {
            appDispatch(setCrossSellProductRulesUploadAction({ type: 'SET_FILE_UPLOAD_STATUS', uploadStatus: FileUploadStatus.PROGRESS }));
            const isImported = await appDispatch(importCrossSellProductRulesAction(csvFile, importMode));
            if (!isImported) {
                appDispatch(setCrossSellProductRulesUploadAction({ type: 'SET_FILE_UPLOAD_STATUS', uploadStatus: FileUploadStatus.IDLE }));
                setLimitError(translations.personalizationSettings!.crossSellProductsRulesMaxLimitReached.replace('__limit__', '3,500'));
                return;
            }
            handleClose();
        } catch (err) {
            const { error } = err as ProcessedError;
            if ((error as AxiosError).code === 'ERR_NETWORK') {
                appDispatch(setCrossSellProductRulesUploadAction({
                    type: 'SET_FILE_UPLOAD_STATUS',
                    uploadStatus: FileUploadStatus.NETWORK_ERROR
                }));
                return;
            }
            handleClose();
        }
    };

    const handleSubmit = async (values: { csvFile: File }) => {
        setLimitError('');
        const hasExistingRules = (crossSellProductRules?.rules?.length ?? 0) > 0;

        if (!hasExistingRules) {
            await handleCSVImport(values.csvFile, CSVImportModesTypes.REPLACE);
            return;
        }

        setPendingCsvFile(values.csvFile);
        setImportModeDialogOpen(true);
    };

    const handleChooseImportMode = async (importMode: CSVImportModesTypes) => {
        if (!pendingCsvFile) return;
        setLoadingMode(importMode);
        setImportModeDialogOpen(false);
        await handleCSVImport(pendingCsvFile, importMode);
        setLoadingMode(null);
        setPendingCsvFile(null);
    };

    const handleCancelImportMode = () => {
        setImportModeDialogOpen(false);
        setPendingCsvFile(null);
    };

    const handleClose = () => {
        setLimitError('');
        appDispatch(setCrossSellProductRulesUploadAction({ type: 'CLOSE_FORM' }));
    };

    const handleOpen = () => appDispatch(setCrossSellProductRulesUploadAction({ type: 'OPEN_IMPORT_FORM' }));

    const initialValues: { csvFile: File } = {
        csvFile: new File([], '', { type: 'text/csv' }),
    };

    return (
        <>
            <Tooltip
                placement='top'
                title={translations.personalizationSettings!.importLabel}
            >
                <StyledIconButton onClick={handleOpen}>
                    <Icons.FileUploadOutlined />
                </StyledIconButton>
            </Tooltip>
            <Dialog
                open={openDialog}
                onClose={handleClose}
                aria-hidden='false'
                title={translations.personalizationSettings!.crossSellRulesImportRulesDialogTitle}
            >
                <Formik
                    initialValues={initialValues}
                    validationSchema={() => validationSchema(translations)}
                    onSubmit={handleSubmit}
                >
                    {({ setFieldValue, errors, values }) => (
                        <Form data-automationtestid='form'>
                            <ScrollToFormValidationError />
                            <Box data-dialog="body">

                                <StyledNote>{translations.personalizationSettings!.crossSellRulesImportRulesNote}</StyledNote>
                                <InfoContainer>
                                    <Typography fontWeight={500}>
                                        {translations.personalizationSettings!.crossSellRulesImportRulesDialogSubtitle}
                                    </Typography>
                                    <ul>
                                        <li>
                                            <InfoTitle>{translations.personalizationSettings!.crossSellRulesImportRulesDialogSubtitleSeedId}</InfoTitle>
                                            {translations.personalizationSettings!.crossSellRulesImportRulesDialogSubtitleSeedIdDescription}
                                        </li>
                                        <li>
                                            <InfoTitle>{translations.personalizationSettings!.crossSellRulesImportRulesDialogSubtitlePinnedIds}</InfoTitle>
                                            {translations.personalizationSettings!.crossSellRulesImportRulesDialogSubtitlePinnedIdsDescription}
                                        </li>
                                        <li>
                                            <InfoTitle>{translations.personalizationSettings!.crossSellRulesImportRulesDialogSubtitleBlockedIDs}</InfoTitle>
                                            {translations.personalizationSettings!.crossSellRulesImportRulesDialogSubtitleBlockedIDsDescription}
                                        </li>
                                        <li>
                                            <InfoTitle>{translations.personalizationSettings!.productsLimitDialogInfoTitle}</InfoTitle>
                                            {translations.personalizationSettings!.maxProductAllowedDialogDescription.replace('__limit__', '3,500')}
                                        </li>
                                        <li>
                                            <InfoTitle>{translations.personalizationSettings!.csvImportModesInfoTitle}</InfoTitle>
                                            {translations.personalizationSettings!.csvImportModesDialogDescription}
                                        </li>
                                    </ul>
                                </InfoContainer>
                                <ChooseFileBox>
                                    <Box>
                                        <UploadFileButton
                                            variant="contained"
                                            startIcon={<Icons.UploadOutlined />}
                                            fileName='csvFile'
                                            fileTypeAccepts='.csv'
                                            onFileChange={(e) => {
                                                if (e.currentTarget.files) {
                                                    setFieldValue('csvFile', e.currentTarget.files?.[0]);
                                                    setLimitError('');
                                                    e.currentTarget.value = '';

                                                }
                                            }}
                                        >
                                            {translations.personalizationSettings!.uploadFormFileUploadCsvButtonLabel}
                                        </UploadFileButton>

                                        <Typography> {
                                            values.csvFile.name
                                                ? values.csvFile.name
                                                : translations.personalizationSettings!.uploadFormFileUploadCsvButtonNoFileLabel
                                        }
                                        </Typography>
                                    </Box>
                                    {errors.csvFile && typeof errors.csvFile === 'string' && (
                                        // We need to have className='Mui-error' then only scroll will trigger onsubmit
                                        <FormHelperText className='Mui-error'>{errors.csvFile}</FormHelperText>
                                    )}
                                    {limitError && (
                                        <FormHelperText className='Mui-error'>{limitError}</FormHelperText>
                                    )}
                                </ChooseFileBox>
                            </Box>
                            <Box data-dialog="action">
                                <Button
                                    disabled={fileUploadStatus === FileUploadStatus.PROGRESS}
                                    variant="outlined"
                                    onClick={handleClose}
                                >
                                    {translations.personalizationSettings!.globalBoostedRulesDeleteCancelLabel}
                                </Button>
                                <SubmitButton isSaving={fileUploadStatus === FileUploadStatus.PROGRESS}>
                                    {translations.personalizationSettings!.importButtonLabel}
                                </SubmitButton>
                            </Box>
                        </Form>
                    )}
                </Formik>
            </Dialog>

            <ConfirmDialog
                open={importModeDialogOpen}
                onClose={handleCancelImportMode}
                aria-hidden='false'
                title={translations.personalizationSettings!.productRulesImportModeDialogTitle}
            >
                <Box data-dialog='body'>
                    <Container>
                        <Typography>
                            {translations.personalizationSettings!.crossSellRulesImportModeDialogMessage}
                        </Typography >

                        <Box>
                            <Typography>
                                {translations.personalizationSettings!.productRulesImportModeReplaceButtonLabel}
                            </Typography >
                            <Typography>
                                {translations.personalizationSettings!.productRulesImportModeReplaceDescription}
                            </Typography>
                        </Box >

                        <Box>
                            <Typography>
                                {translations.personalizationSettings!.productRulesImportModeAppendButtonLabel}
                            </Typography >
                            <Typography>
                                {translations.personalizationSettings!.productRulesImportModeAppendDescription}
                            </Typography>
                        </Box >
                    </Container >
                </Box >
                <Box data-dialog='action'>
                    <Button
                        disabled={loadingMode !== null}
                        variant='outlined'
                        onClick={() => handleChooseImportMode(CSVImportModesTypes.APPEND)}
                    >
                        {loadingMode === CSVImportModesTypes.APPEND
                            ? translations.personalizationSettings!.productRulesImportModeAppendingLabel
                            : translations.personalizationSettings!.productRulesImportModeAppendButtonLabel}
                    </Button>
                    <Button
                        disabled={loadingMode !== null}
                        variant='contained'
                        onClick={() => handleChooseImportMode(CSVImportModesTypes.REPLACE)}
                    >
                        {loadingMode === CSVImportModesTypes.REPLACE
                            ? translations.personalizationSettings!.productRulesImportModeReplacingLabel
                            : translations.personalizationSettings!.productRulesImportModeReplaceButtonLabel}
                    </Button>
                </Box>
            </ConfirmDialog >
        </>
    );
};

export default ImportRulesButton;
