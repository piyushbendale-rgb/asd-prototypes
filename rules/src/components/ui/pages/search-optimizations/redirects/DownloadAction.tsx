import React from 'react';
import { FileExportType } from '@/enums/file-export-type';
import Box from '@/components/ui/common/elements/layout/Box';
import { downloadFileAction } from '@/store/redirects/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { DownloadIconButton } from '@/components/ui/pages/search-optimizations/redirects/styles/DownloadAction.style';

const DownloadAction: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { searchData } = useAppSelector((state: RootState) => state.redirectsState);
    const { translations } = useTranslation();

    const handleClick = (fileType: FileExportType) => async (_e: React.MouseEvent<HTMLButtonElement>) => {
        await appDispatch(downloadFileAction('Redirects', fileType));
    };

    return (
        <Box data-automationtestid='download-button'>
            <DownloadIconButton
                tooltip={translations.application!.label.downloadToolTipText}
                disabled={searchData.length === 0}
                icon={'FileDownloadOutlined'}
                onClick={handleClick(FileExportType.CSV)}
            />
        </Box>
    );
};

export default DownloadAction;
