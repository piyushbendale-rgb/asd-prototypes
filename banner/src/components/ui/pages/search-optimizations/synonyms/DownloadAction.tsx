import theme from '@/components/theme';
import React, { useReducer } from 'react';
import { SynonymsType } from '@/enums/synonyms-type';
import { FileExportType } from '@/enums/file-export-type';
import { downloadFileAction } from '@/store/synonyms/action';
import Box from '@/components/ui/common/elements/layout/Box';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';

type MenuState = {
    anchorEl: HTMLElement | null;
    openDialog: boolean;
    loading: boolean;
};

type Action =
    | { type: 'SET_ANCHOR_EL'; payload: HTMLElement | null }
    | { type: 'RESET' };

const initialState: MenuState = {
    anchorEl: null,
    openDialog: false,
    loading: false,
};

function reducer(state: MenuState, action: Action): MenuState {
    switch (action.type) {
        case 'SET_ANCHOR_EL':
            return { ...state, anchorEl: action.payload };
        default: //RESET state
            return initialState;
    }
}

const DownloadAction: React.FC<
    {
        synonymsType: string,
    }
> =
    (
        {
            synonymsType,
        }
    ) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { oneWaySearchData, groupedSearchData } = useAppSelector((state: RootState) => state.synonymsState);
        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl } = state;

        const openMenu = Boolean(anchorEl);

        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
            dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });

        const handleClose = () => dispatch({ type: 'RESET' });

        const handleClickMenu = (fileType: FileExportType) => async () => {
            await appDispatch(downloadFileAction('Synonyms', fileType, synonymsType));
        };

        return (
            <Box data-automationtestid='download-button'>
                <ActionMenu
                    menuItems={[
                        {
                            key: 'Export CSV',
                            onClick: handleClickMenu(FileExportType.CSV),
                            children: translations.synonyms!.exportCsvButtonLabel
                        },
                        {
                            key: 'Export Spreadsheet',
                            onClick: handleClickMenu(FileExportType.SPREADSHEET),
                            children: translations.synonyms!.exportSpreadsheetButtonLabel
                        },
                    ]}
                    onClose={handleClose}
                    iconSx={{
                        height: '40px',
                        padding: '16px',
                        borderRadius: '4px',
                        border: `1px solid ${theme.palette.athos.custom03}`,
                        '& svg': {
                            color: theme.palette.athos.custom03
                        }
                    }}
                    anchorEl={anchorEl}
                    icon={'FileDownloadOutlined'}
                    open={openMenu}
                    iconButtonTitle={translations.application!.label.downloadToolTipText}
                    onClickActionBtn={handleClick}
                    disabled={
                        (synonymsType === SynonymsType.GROUPED && groupedSearchData.length === 0) ||
                        (synonymsType !== SynonymsType.GROUPED && oneWaySearchData.length === 0)
                    }
                />
            </Box>
        );
    };

export default DownloadAction;
