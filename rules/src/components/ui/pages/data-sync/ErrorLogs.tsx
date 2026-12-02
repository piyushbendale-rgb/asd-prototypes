import { useState } from 'react';
import { UserRole } from '@/enums/user-roles';
import { IndexStatus } from '@/enums/index-status';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { DataSyncInfoStatus } from '@/enums/data-sync-info-status';
import { handleErrorAction } from '@/store/responseHandling/action';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import ErrorLogsUser from '@/components/ui/pages/data-sync/ErrorLogsUser';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import { seContinueIndexingDialogStateAction } from '@/store/data-sync-etl-info/action';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { updateDataSyncAction, getDataSyncStatusIntervalAction } from '@/store/feeds/data-sync-action';
import { RootState, useAppDispatch, useAppSelector, useFeeds, useTranslation, useUser } from '@/store';
import { Container, ErrorHeader, TabWithIcon } from '@/components/ui/pages/data-sync/styles/ErrorLogs.style';

const ErrorLogs: React.FC = () => {
    const { firstFeed, dataSyncFeed } = useFeeds();
    const { dataSyncInfo } = useAppSelector((state: RootState) => state.dataSyncEtlInfoState);
    const [selectedLogTabIndex, setSelectedLogTabIndex] = useState(0);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const currentUser = useUser();
    const [saving, setSaving] = useState(false);

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setSelectedLogTabIndex(newValue);
    };

    const handleResync = async () => {
        try {
            setSaving(true);
            const updatedFeed = {
                ...dataSyncFeed,
                nextIndexTime: null,
                indexStatus: IndexStatus.WAITING,
                indexRequestedBy: currentUser?.email
            };
            await appDispatch(updateDataSyncAction(firstFeed.id ?? 0, updatedFeed));
            await appDispatch(getDataSyncStatusIntervalAction());
        } catch (error) {
            appDispatch(handleErrorAction({ error: error as Error, showSnackbar: true }));
        } finally {
            setSaving(false);
        }
    };

    return (
        <Container>
            <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]} fallback={<ErrorLogsUser />}>
                <Box>
                    <Tabs value={selectedLogTabIndex} onChange={handleTabChange} aria-label="logs tabs">
                        <Tab data-automationtestid='tab-menu-1' label={translations.dataSync!.userLogHeader} />
                        <TabWithIcon
                            icon={<Icons.LockOutlined />}
                            iconPosition='end'
                            data-automationtestid='tab-menu-2'
                            label={translations.dataSync!.adminLogHeader}
                        />
                    </Tabs>
                </Box>
                {/* TODO: Nethaji: This can be container or box kind of component which will have specific background and scrollbar to cater multi line message */}
                <TabPanel value={selectedLogTabIndex} index={0}>
                    <ErrorHeader paused={IndexStatus.PAUSED === dataSyncFeed.indexStatus}>
                        {
                            IndexStatus.PAUSED === dataSyncFeed.indexStatus
                                ? translations.dataSync!.pausedError
                                : translations.dataSync!.errorDuring.replace('__step__',
                                    dataSyncInfo?.extract.status === DataSyncInfoStatus.ERROR
                                        ? translations.dataSync!.extractTitle
                                        : dataSyncInfo?.transform.status === DataSyncInfoStatus.ERROR
                                            ? translations.dataSync!.transformTitle
                                            : translations.dataSync!.loadTitle
                                )

                        }
                        {
                            IndexStatus.PAUSED === dataSyncFeed.indexStatus
                                ? <Icons.WarningAmberOutlined />
                                : <Icons.ErrorOutlineOutlined />
                        }
                    </ErrorHeader>

                    {dataSyncFeed.indexErrorMessage && <p>{dataSyncFeed.indexErrorMessage}</p>}

                </TabPanel>
                <TabPanel value={selectedLogTabIndex} index={1}>
                    <p>
                        {dataSyncFeed.indexHintMessage ? dataSyncFeed.indexHintMessage : translations.dataSync!.adminViewNoErrorsMessage}
                    </p>
                </TabPanel>

            </SecuredRoleBasedAccess>
            {
                dataSyncFeed.indexStatus === IndexStatus.PAUSED &&
                <>
                    <Button
                        variant='outlined'
                        onClick={() => handleResync()}
                        disabled={![IndexStatus.DONE, IndexStatus.CANCELLED, IndexStatus.ERROR, IndexStatus.PAUSED].includes(dataSyncFeed.indexStatus) || saving}
                    >
                        {translations.dataSync!.resyncButtonLabel}
                    </Button>
                    <Button
                        variant='contained'
                        onClick={() => appDispatch(seContinueIndexingDialogStateAction(true))}
                    >
                        {translations.dataSync!.continueIndexingButtonLabel}
                    </Button>
                </>
            }
        </Container >
    );
};

export default ErrorLogs;
