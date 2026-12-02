import React from 'react';
import { signOutAction } from '@/store/auth/action';
import { useAppDispatch, useTranslation } from '@/store';
import { broadcastMessage } from '@/hooks/useBroadcastChannel';
import AlertDialog from '@/components/ui/common/action-dialog/Index';

//TODO: Integrate this component in future based on refresh usecases. 
const SessionTimeout = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    const handleAction = async () => {
        await appDispatch(signOutAction());
        broadcastMessage('SUCCESSFUL_SIGNOUT');
        window.location.href = '/signin';
    };

    //Todo: Needs to be set up correctly
    return (
        <>
            <AlertDialog
                loading={false}
                openDialog={false}
                handleClose={() => { }}
                handleAction={handleAction}
                title={translations.topNavigation!.sessionTimeoutConfirmationDialogTitle}
                agreeText={translations.topNavigation!.sessionTimeoutAgreeButtonText}
                confirmationText={translations.topNavigation!.sessionTimeoutConfirmationDialogText}
            />
        </>
    );
};

export default SessionTimeout;
