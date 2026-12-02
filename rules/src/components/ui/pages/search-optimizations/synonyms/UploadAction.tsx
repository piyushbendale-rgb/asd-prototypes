import React from 'react';
import { SynonymsType } from '@/enums/synonyms-type';
import Icons from '@/components/ui/common/elements/Icons';
import { MAX_SYNONYMS_LIMIT } from '@/store/synonyms/slice';
import { setUploadFormAction } from '@/store/synonyms/action';
import { FileUploadStatus } from '@/enums/file-upload-status';
import AdminButton from '@/components/ui/common/admin-button/Index';
import FileTransferStatus from '@/components/ui/common/file-transfer-status/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import UploadForm from '@/components/ui/pages/search-optimizations/synonyms/UploadForm';
import { Dialog } from '@/components/ui/pages/search-optimizations/synonyms/styles/PageContent.style';

const UploadAction: React.FC<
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
        const { uploadFormState, oneWaySynonyms, groupedSynonyms } = useAppSelector((state: RootState) => state.synonymsState);

        const openUplaodForm = () => appDispatch(setUploadFormAction({ type: 'OPEN_FORM' }));
        const handleClose = () => appDispatch(setUploadFormAction({ type: 'CLOSE_FORM' }));

        return (
            <>
                <AdminButton
                    variant='outlined'
                    onClick={openUplaodForm}
                    startIcon={<Icons.LockOutlined />}
                    disabled={oneWaySynonyms.length + groupedSynonyms.length >= MAX_SYNONYMS_LIMIT}
                >
                    {translations.synonyms!.uploadButtonLabel}
                </AdminButton>
                <Dialog
                    open={uploadFormState.openDialog}
                    title={
                        synonymsType === SynonymsType.ONEWAY
                            ? translations.synonyms!.oneWaySynonymsUploadFormTitle
                            : translations.synonyms!.groupSynonymsUploadFormTitle
                    }
                    onClose={handleClose}
                >
                    {uploadFormState.fileUploadStatus === FileUploadStatus.IDLE ?
                        <UploadForm synonymsType={synonymsType} />
                        :
                        <FileTransferStatus
                            fileUploadStatus={uploadFormState.fileUploadStatus}
                            setFileUploadStatus={(status) => appDispatch(setUploadFormAction({ type: 'SET_FILE_UPLOAD_STATUS', uploadStatus: status }))}
                            progressHeaderText={translations.synonyms!.progressHeaderText}
                            errorHeaderText={translations.synonyms!.errorHeaderText}
                            progressDescriptionText={translations.synonyms!.progressDescriptionText}
                            errorDescriptionText={translations.synonyms!.errorDescriptionText}
                            retryButtonText={translations.synonyms!.retryButtonText}
                        />
                    }
                </Dialog>
            </>
        );
    };


export default UploadAction;
