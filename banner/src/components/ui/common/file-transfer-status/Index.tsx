import React from 'react';
import { FileUploadStatus } from '@/enums/file-upload-status';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { StatusBox } from '@/components/ui/common/file-transfer-status/styles/Index.style';

const FileTransferStatus: React.FC<
    {
        fileUploadStatus: string
        setFileUploadStatus: (_status: FileUploadStatus) => void;
        progressHeaderText: string;
        errorHeaderText: string;
        progressDescriptionText: string;
        errorDescriptionText: string;
        retryButtonText: string;
    }
> = (
    {
        fileUploadStatus,
        setFileUploadStatus,
        progressHeaderText,
        errorHeaderText,
        progressDescriptionText,
        errorDescriptionText,
        retryButtonText,
    }
) => {
        return (
            <StatusBox data-automationtestid='file-transfter-status'>
                {fileUploadStatus === FileUploadStatus.NETWORK_ERROR && <ErrorOutlineIcon />}
                <Typography>
                    {fileUploadStatus === FileUploadStatus.NETWORK_ERROR ? errorHeaderText : progressHeaderText}
                </Typography>
                <Typography>
                    {fileUploadStatus === FileUploadStatus.NETWORK_ERROR ? errorDescriptionText : progressDescriptionText}
                </Typography>
                {fileUploadStatus === FileUploadStatus.NETWORK_ERROR && (
                    <Button variant="contained" onClick={() => setFileUploadStatus(FileUploadStatus.IDLE)}>
                        {retryButtonText}
                    </Button>
                )
                }
            </StatusBox >
        );
    };

export default FileTransferStatus;
