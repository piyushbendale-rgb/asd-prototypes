import React from 'react';
import { useRouter } from 'next/router';
import { openSnackbarAction } from '@/store/snackbar/action';
import { ProcessedError } from '@/store/responseHandling/action';
import ActionDialog from '@/components/ui/common/action-dialog/Index';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import { setFormLinkDialogState } from '@/store/external-authorizations/slice';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { linkAttentiveProviderAccountAction } from '@/store/external-authorizations/action';

const LinkAccountDialog: React.FC = () => {
    const appDispatch = useAppDispatch();
    const router = useRouter();
    const { translations } = useTranslation();
    const [loading, setLoading] = React.useState(false);
    const {
        providerAccountLinkDialogState: { linkedProvider, openDialog },
        providers
    } = useAppSelector((state: RootState) => state.externalAuthorizationsState);
    const firstLinkedSite =
        linkedProvider?.websites?.[0]
            ? `${linkedProvider.websites[0].name} (${linkedProvider.websites[0].siteId})`
            : '-';

    const handleClose = () => {
        const { providerAccountId: _, ...restQuery } = router.query;
        router.replace({ pathname: router.pathname, query: restQuery }, undefined, { shallow: true });
        appDispatch(setFormLinkDialogState({ type: 'CLOSE_DIALOG' }));
    };

    const handleAction = async () => {
        const currentProvider = providers[ExternalConnectorTypes.ATTENTIVE];
        const targetSiteIds = (linkedProvider?.websites ?? []).map((website) => website.siteId);
        const currentProviderSiteIds = (currentProvider?.websites ?? []).map((website) => website.siteId);
        const linkedSiteIds = Array.from(new Set([...targetSiteIds, ...currentProviderSiteIds]));

        try {
            setLoading(true);
            await appDispatch(linkAttentiveProviderAccountAction(
                linkedProvider?.authId ?? 0,
                linkedSiteIds,
                currentProvider?.authId ?? 0
            ));
            handleClose();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(openSnackbarAction('error', errorStringSet));
        } finally {
            setLoading(false);
        }
    };

    return (
        <ActionDialog
            loading={loading}
            openDialog={openDialog}
            handleClose={handleClose}
            handleAction={handleAction}
            title={translations.attentive!.providerAccountLinkDialogTitle}
            agreeText={translations.attentive!.providerAccountLinkDialogAgreeText}
            disagreeText={translations.attentive!.providerAccountLinkDialogDisagreeText}
            confirmationText={
                <ReplaceStringKeyword
                    inputText={translations.attentive!.providerAccountLinkDialogConfirmationText}
                    searchText='__siteid__'
                >
                    <strong>{firstLinkedSite}</strong>
                </ReplaceStringKeyword>
            }
        />
    );
};

export default LinkAccountDialog;
