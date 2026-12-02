import React, { useState } from 'react';
import { IndexStatus } from '@/enums/index-status';
import { handleErrorAction } from '@/store/responseHandling/action';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import SearchConfigurationName from '@/enums/search-configuration-name';
import SearchConfigurationType from '@/enums/search-configuration-type';
import { setForceReIndexDialogStateAction } from '@/store/data-sync-etl-info/action';
import { updateDataSyncAction, getDataSyncStatusIntervalAction } from '@/store/feeds/data-sync-action';
import { RootState, useAppDispatch, useAppSelector, useFeeds, useTranslation, useUser } from '@/store';
import { createOrUpdateMultipleSearchConfigurationsAction } from '@/store/search-configurations/action';

const ForceReIndexDialog: React.FC = () => {
    const { forceReIndexDialogState } = useAppSelector((state: RootState) => state.dataSyncEtlInfoState);
    const [loading, setLoading] = useState(false);
    const { firstFeed, dataSyncFeed } = useFeeds();
    const currentUser = useUser();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const closeExitDialog = () => appDispatch(setForceReIndexDialogStateAction(false));

    const handleAction = async () => {
        try {
            setLoading(true);
            const updatedFeed = {
                ...dataSyncFeed,
                nextIndexTime: null,
                indexStatus: IndexStatus.WAITING,
                indexRequestedBy: currentUser?.email,
                executionMode: 'MANUAL'
            };
            await appDispatch(createOrUpdateMultipleSearchConfigurationsAction([
                {
                    type: SearchConfigurationType.INDEX,
                    feedId: firstFeed?.id ?? 0,
                    name: SearchConfigurationName.FORCE_UPDATE,
                    value: 'true'
                }
            ]));
            await appDispatch(updateDataSyncAction(dataSyncFeed.id ?? 0, updatedFeed));
            appDispatch(getDataSyncStatusIntervalAction());
        } catch (error) {
            appDispatch(handleErrorAction({ error: error as Error, showSnackbar: true }));
        } finally {
            setLoading(false);
            closeExitDialog();
        }
    };

    return (
        <AlertDialog
            loading={loading}
            handleAction={handleAction}
            handleClose={closeExitDialog}
            openDialog={forceReIndexDialogState.openDialog}
            title={translations.dataSync!.forceReIndexDialogTitle}
            agreeText={translations.dataSync!.forceReIndexDialogAgreeLabel}
            disagreeText={translations.dataSync!.forceReIndexDialogDisagreeLabel}
            confirmationText={translations.dataSync!.forceReIndexConfirmationText}
        />
    );
};

export default ForceReIndexDialog;
