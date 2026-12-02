import React, { useState } from 'react';
import { clearAllCookies } from '@/utils/cookie';
import { signOutAction } from '@/store/auth/action';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import { clearLocalStorageItems } from '@/utils/localStorage';
import { broadcastMessage } from '@/hooks/useBroadcastChannel';
import { clearSessionStorageItems } from '@/utils/sessionStorage';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { MenuItem } from '@/components/ui/application/top-nav/user-menu/styles/ClearAppCacheMenuItem.style';

const ClearAppCacheMenuItem = () => {
    const { translations } = useTranslation();
    const [openConfirmationDialog, setOpenConfirmationDialog] = useState<boolean>(false);
    const appDispatch = useAppDispatch();

    const handleAction = async () => {
        await appDispatch(signOutAction());
        clearLocalStorageItems();
        clearSessionStorageItems();
        clearAllCookies();
        setOpenConfirmationDialog(false);
        broadcastMessage('CLEAR_APP_CACHE'); //send broadcast message to reload other tabs
        window.location.href = '/signin';
    };

    return (
        <>
            <MenuItem
                onClick={() => setOpenConfirmationDialog(true)}
                data-automationtestid='header-link-clearAppCache'>
                <Icons.CleaningServicesOutlined />
                <Typography>{translations.topNavigation!.clearAppCache}</Typography>
            </MenuItem>
            <AlertDialog
                loading={false}
                openDialog={openConfirmationDialog}
                handleClose={() => setOpenConfirmationDialog(false)}
                handleAction={handleAction}
                title={translations.topNavigation!.clearAppCacheConfirmationDialogTitle}
                disagreeText={translations.topNavigation!.clearAppCacheCancelButtonText}
                agreeText={translations.topNavigation!.clearAppCacheAgreeButtonText}
                confirmationText={translations.topNavigation!.clearAppCacheConfirmationDialogText}
            />
        </>
    );
};

export default ClearAppCacheMenuItem;
