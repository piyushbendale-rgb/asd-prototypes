import React, { useState } from 'react';
import { isValidJSON } from '@/utils/generic';
import { IndexStatus } from '@/enums/index-status';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { handleErrorAction } from '@/store/responseHandling/action';
import TextField from '@/components/ui/common/elements/input/TextField';
import SearchConfigurationName from '@/enums/search-configuration-name';
import SearchConfigurationType from '@/enums/search-configuration-type';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { seContinueIndexingDialogStateAction } from '@/store/data-sync-etl-info/action';
import { updateDataSyncAction, getDataSyncStatusIntervalAction } from '@/store/feeds/data-sync-action';
import { RootState, useAppDispatch, useAppSelector, useFeeds, useTranslation, useUser } from '@/store';
import { createOrUpdateMultipleSearchConfigurationsAction } from '@/store/search-configurations/action';
import { Container, Dialog } from '@/components/ui/pages/data-sync/styles/ContinueIndexingDialog.style';

const ContinueIndexingDialog: React.FC = () => {
    const { continueIndexingDialogState } = useAppSelector((state: RootState) => state.dataSyncEtlInfoState);
    const [loading, setLoading] = useState(false);
    const { firstFeed, dataSyncFeed } = useFeeds();
    const appDispatch = useAppDispatch();
    const currentUser = useUser();
    const [confirmText, setConfirmText] = useState('');
    const { translations } = useTranslation();

    const closeExitDialog = () => {
        setConfirmText('');
        appDispatch(seContinueIndexingDialogStateAction(false));
    };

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
            await appDispatch(updateDataSyncAction(firstFeed.id ?? 0, updatedFeed));
            appDispatch(getDataSyncStatusIntervalAction());
        } catch (error) {
            appDispatch(handleErrorAction({ error: error as Error, showSnackbar: true }));
        } finally {
            closeExitDialog();
        }
    };

    return (
        <Dialog
            loading={loading}
            onAgree={handleAction}
            onClose={closeExitDialog}
            onDisagree={closeExitDialog}
            disabled={confirmText !== 'CONFIRM'}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
            open={continueIndexingDialogState.openDialog}
            title={translations.dataSync!.continueIndexingDialogTitle}
            agreeText={translations.dataSync!.continueIndexingDialogAgreeLabel}
            disagreeText={translations.dataSync!.continueIndexingDialogDisagreeLabel}
        >
            <Typography>
                {translations.dataSync!.continueIndexingDialogDescription}
            </Typography>

            <Container>
                <Box>
                    <Typography>
                        {translations.dataSync!.continueIndexingDialogCurrentFeedSizeLabel}
                    </Typography>
                    <Typography>
                        {
                            isValidJSON(dataSyncFeed?.indexHintMessage ?? '')
                            && JSON.parse(dataSyncFeed!.indexHintMessage ?? '{}').activeIndexCount
                        }
                    </Typography>
                </Box>
                <Box>
                    <Typography>
                        {translations.dataSync!.continueIndexingDialogFinalIndexSizeLabel}
                    </Typography>
                    <Typography>
                        {
                            isValidJSON(dataSyncFeed?.indexHintMessage ?? '')
                            && JSON.parse(dataSyncFeed!.indexHintMessage ?? '{}').lastIndexCount
                        }
                        <Icons.TrendingDownOutlined />
                    </Typography>
                </Box>
            </Container>

            <TextField
                fullWidth
                size="small"
                variant="outlined"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder={translations.dataSync!.continueIndexingDialogConfirmPlaceholder}
            />
        </Dialog>
    );
};

export default ContinueIndexingDialog;
