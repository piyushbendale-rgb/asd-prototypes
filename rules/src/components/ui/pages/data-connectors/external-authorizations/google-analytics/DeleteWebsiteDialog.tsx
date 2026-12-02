import React from 'react';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { updateExternalAuthorizationAction } from '@/store/external-authorizations/action';

const DeleteWebsiteDialog: React.FC<
    {
        websiteToDeleteID: string;
        openDialog: boolean;
        setOpenDialog: React.Dispatch<React.SetStateAction<boolean>>
    }
> = (
    {
        websiteToDeleteID,
        openDialog,
        setOpenDialog
    }
) => {
        const { providers } = useAppSelector((state: RootState) => state.externalAuthorizationsState);
        const [loading, setLoading] = React.useState(false);
        const { translations } = useTranslation();
        const appDispatch = useAppDispatch();

        const handleClose = () => setOpenDialog(false);

        const handleDeleteField = async () => {
            setLoading(true);
            const { websites = [], authId = 0 } = providers[ExternalConnectorTypes.GOOGLE_ANALYTICS] || {};
            const siteIds = websites?.flatMap(website => website.siteId !== websiteToDeleteID ? [website.siteId] : []) ?? [];
            appDispatch(updateExternalAuthorizationAction(authId ?? 0, { siteIds }));
            setLoading(false);
            handleClose();
        };

        return (
            <DeleteDialog
                loading={loading}
                openDialog={openDialog}
                handleClose={handleClose}
                handleAction={handleDeleteField}
                title={translations.googleAnalyticsConfigurations!.deleteWebsiteDialogTitle}
                agreeText={translations.googleAnalyticsConfigurations!.deleteWebsiteDialogAgreeText}
                disagreeText={translations.googleAnalyticsConfigurations!.deleteWebsiteDialogDisagreeText}
                confirmationText={translations.googleAnalyticsConfigurations!.deleteWebsiteDialogConfirmationText}
            />
        );
    };

export default DeleteWebsiteDialog;
