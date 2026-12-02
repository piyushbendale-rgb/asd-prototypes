import React, { useState } from 'react';
import { broadcastMessage } from '@/hooks/useBroadcastChannel';
import FeaturePermissionName from '@/enums/feature-permission-name';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import { useAppDispatch, useFeaturePermissions, useTranslation } from '@/store';
import { createFeaturePermissionsAction, getFeaturePermissionsAction, updateFeaturePermissionsAction } from '@/store/feature-permissions/action';

const FeatureToggleDialog: React.FC<
    {
        name: FeaturePermissionName,
        open: boolean
        closeDialog: () => void
    }
> = (
    {
        name,
        open,
        closeDialog
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { featurePermissions } = useFeaturePermissions();
        const [loading, setIsLoading] = useState(false);

        const handleAction = async () => {
            try {
                setIsLoading(true);
                if (featurePermissions.hasOwnProperty(name)) {
                    await appDispatch(updateFeaturePermissionsAction(name, { enabled: !featurePermissions[name] }));
                } else {
                    await appDispatch(createFeaturePermissionsAction({ name, enabled: true }));
                }
                broadcastMessage('UPDATE_FEATURE_PERMISSION'); //send broadcast message to reload other tabs
            } catch (error) {
                appDispatch(getFeaturePermissionsAction());
            } finally {
                setIsLoading(false);
                closeDialog();
            }
        };

        return (
            <AlertDialog
                loading={loading}
                openDialog={open}
                handleClose={closeDialog}
                handleAction={handleAction}
                disagreeText={translations.manageFeatures!.featureToggleDisagreeText}
                agreeText={translations.manageFeatures!.featureToggleAgreeText}
                title={
                    !featurePermissions[name]
                        ? translations.manageFeatures!.featureToggleDialogEnableTitle
                        : translations.manageFeatures!.featureToggleDialogDisableTitle
                }
                confirmationText={
                    !featurePermissions[name]
                        ? translations.manageFeatures!.featureToggleEnableConfirmText
                        : translations.manageFeatures!.featureToggleDisableConfirmText
                }
            />
        );
    };

export default FeatureToggleDialog;
