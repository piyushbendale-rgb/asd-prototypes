import React, { useState } from 'react';
import { signOutAction } from '@/store/auth/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import { broadcastMessage } from '@/hooks/useBroadcastChannel';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { MenuItem } from '@/components/ui/application/top-nav/user-menu/styles/SignOutMenuItem.style';

const SignoutMenuItem = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [openConfirmationDialog, setOpenConfirmationDialog] = useState<boolean>(false);
    const { isSignoutLoading } = useAppSelector((state: RootState) => state.authState);

    const handleAction = async () => {
        await appDispatch(signOutAction());
        broadcastMessage('SUCCESSFUL_SIGNOUT');
        setOpenConfirmationDialog(false);
        window.location.href = '/signin';
    };

    return (
        <>
            <MenuItem
                onClick={() => setOpenConfirmationDialog(true)}
                data-automationtestid='header-link-logout'>
                <Icons.ExitToApp />
                <Typography >{translations.topNavigation!.userMenuAccountSignout}</Typography>
            </MenuItem>
            <AlertDialog
                loading={isSignoutLoading ?? false}
                openDialog={openConfirmationDialog}
                handleClose={() => setOpenConfirmationDialog(false)}
                handleAction={handleAction}
                title={translations.topNavigation!.signOutMenuItemTitle}
                disagreeText={translations.topNavigation!.signOutCancelButtonText}
                agreeText={translations.topNavigation!.signOutAgreeButtonText}
                confirmationText={translations.topNavigation!.signOutConfirmationDialogText}
            />
        </>
    );
};

export default SignoutMenuItem;
