import { Redirects } from '@/models/Redirects';
import Icons from '@/components/ui/common/elements/Icons';
import { FileUploadStatus } from '@/enums/file-upload-status';
import { MAX_REDIRECTS_LIMIT } from '@/store/redirects/slice';
import { setUploadFormAction } from '@/store/redirects/action';
import AdminButton from '@/components/ui/common/admin-button/Index';
import FileTransferStatus from '@/components/ui/common/file-transfer-status/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import UploadForm from '@/components/ui/pages/search-optimizations/redirects/UploadForm';
import { Dialog } from '@/components/ui/pages/search-optimizations/redirects/styles/PageContent.style';

const UploadAction: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();

    const { translations } = useTranslation();
    const { uploadFormState, redirects } = useAppSelector((state: RootState) => state.redirectsState);

    const openUplaodForm = () => appDispatch(setUploadFormAction({ type: 'OPEN_FORM' }));
    const handleClose = () => appDispatch(setUploadFormAction({ type: 'CLOSE_FORM' }));
    const uniqueTermsCount = new Set(redirects.flatMap((redirect: Redirects) => redirect.terms)).size;

    return (
        <>
            <AdminButton
                variant='outlined'
                onClick={openUplaodForm}
                startIcon={<Icons.LockOutlined />}
                disabled={uniqueTermsCount >= MAX_REDIRECTS_LIMIT}
            >
                {translations.redirects!.uploadButtonLabel}
            </AdminButton>
            <Dialog
                open={uploadFormState.openDialog}
                title={translations.redirects!.uploadFormTitle}
                onClose={handleClose}
            >
                {uploadFormState.fileUploadStatus === FileUploadStatus.IDLE ?
                    <UploadForm />
                    :
                    <FileTransferStatus
                        fileUploadStatus={uploadFormState.fileUploadStatus}
                        setFileUploadStatus={(status) => appDispatch(setUploadFormAction({ type: 'SET_FILE_UPLOAD_STATUS', uploadStatus: status }))}
                        progressHeaderText={translations.redirects!.progressHeaderText}
                        errorHeaderText={translations.redirects!.errorHeaderText}
                        progressDescriptionText={translations.redirects!.progressDescriptionText}
                        errorDescriptionText={translations.redirects!.errorDescriptionText}
                        retryButtonText={translations.redirects!.retryButtonText}
                    />
                }
            </Dialog>
        </>
    );
};

export default UploadAction;
