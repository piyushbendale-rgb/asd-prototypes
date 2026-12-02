import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import { UserRole } from '@/enums/user-roles';
import { IndexStatus } from '@/enums/index-status';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { ValidationStatus } from '@/enums/validation-status';
import AdminButton from '@/components/ui/common/admin-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import IndexActionMenu from '@/components/ui/pages/data-sync/IndexActionMenu';
import ForceReIndexDialog from '@/components/ui/pages/data-sync/ForceReIndexDialog';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { toggleOpenValidateIndexabilityStatusDialogAction } from '@/store/data-sync-etl-info/action';
import { RootState, useAppDispatch, useAppSelector, useFeeds, useTranslation, useUser } from '@/store';
import { Dialog } from '@/components/ui/pages/data-sync/styles/ValidateIndexabilityStatusDialog.style';
import ValidateIndexabilityStatusDialog from '@/components/ui/pages/data-sync/ValidateIndexabilityStatusDialog';
import { Container, Information, ButtonContainer } from '@/components/ui/pages/data-sync/styles/IndexingSchedule.style';

dayjs.extend(utc);
dayjs.extend(timezone);

const IndexingSchedule: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { firstFeed, dataSyncFeed } = useFeeds();
    const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
    const { translations } = useTranslation();
    const { openValidateIndexabilityStatusDialog } = useAppSelector((state: RootState) => state.dataSyncEtlInfoState);
    const currentUser = useUser();

    const feedLinksStatus = null;
    let nextIndex = dataSyncFeed?.nextIndexTime && dataSyncFeed?.nextIndexTime !== '0001-01-01T00:00:00Z' && dayjs(dataSyncFeed?.nextIndexTime).isValid()
        ? currentUser?.timezoneIdentifier
            ? dayjs.utc(dataSyncFeed?.nextIndexTime)
                .tz(currentUser?.timezoneIdentifier)
                .format('M/D/YYYY [at] h:mm A')
            : translations.dataSync!.noTimeZoneSet
        : '-';

    if (isSiteIndexedAlready) {
        nextIndex = translations.dataSync!.coreMappingLinkBeforeIndexing;
    } else if (
        [
            IndexStatus.REGEN_WAITING,
            IndexStatus.REGEN_RUNNING,
            IndexStatus.PARSER_WAITING,
            IndexStatus.PARSER_RUNNING,
            IndexStatus.REGEN_ERROR,
            IndexStatus.WAITING
        ].includes(dataSyncFeed.indexStatus)
        && [
            IndexStatus.WAITING,
            IndexStatus.WAITING,
            IndexStatus.REGEN_DONE,
        ].includes(dataSyncFeed.indexStatus)) {
        nextIndex = translations.dataSync!.nextIndexPendingStatus;
    } else if (
        [
            IndexStatus.WAITING,
            IndexStatus.WAITING,
            IndexStatus.REGEN_DONE,
        ].includes(dataSyncFeed.indexStatus)
        || [
            IndexStatus.REGEN_RUNNING,
            IndexStatus.PARSER_WAITING,
            IndexStatus.PARSER_RUNNING,
            IndexStatus.CS_IMPORT_WAITING,
            IndexStatus.CS_IMPORT_PENDING,
            IndexStatus.CS_EXPORT_WAITING,
            IndexStatus.CS_EXPORT_PENDING,
            IndexStatus.RUNNING,
            IndexStatus.INDEX_RETRY
        ].includes(dataSyncFeed.indexStatus)) {
        nextIndex = translations.dataSync!.nextIndexInProgressStatus;
    } else if ((firstFeed?.updateIntervalMinutes ?? 0) < 0 || firstFeed.updateIntervalMinutes === null) {
        nextIndex = translations.dataSync!.nextIndexAutomaticUpdateDisabled;
    } else if (dataSyncFeed.nextIndexTime === null) {
        nextIndex = translations.dataSync!.nextIndexPendingStatus;
    }

    const closeForm = () => {
        appDispatch(toggleOpenValidateIndexabilityStatusDialogAction(false));
    };

    return (
        <Container>
            <Information>
                <Box>
                    <Box>
                        <Typography>{translations.dataSync!.headerUpdateIntervalLabel}</Typography>
                        <Typography>{
                            firstFeed?.updateIntervalMinutes === null || firstFeed?.updateIntervalMinutes === undefined
                                ? translations.dataSync!.lastIndexNotAvailableLabel
                                : translations.dataSync![`update-interval-${firstFeed.updateIntervalMinutes}`]
                        }</Typography>
                    </Box>
                    <Box>
                        <Typography>{translations.dataSync!.headerLastIndexCompletedAt}</Typography>
                        <Typography>
                            {dataSyncFeed.lastIndexed
                                ? currentUser?.timezoneIdentifier
                                    ? dayjs
                                        .utc(dataSyncFeed.lastIndexed)
                                        .tz(currentUser.timezoneIdentifier)
                                        .format('M/D/YYYY [at] h:mm A')
                                    : translations.dataSync!.noTimeZoneSet
                                : '-'}
                        </Typography>
                    </Box>
                    <Tooltip
                        title={firstFeed?.updateIntervalMinutes === null || firstFeed?.updateIntervalMinutes === undefined
                            ? translations.dataSync!.lastIndexNotAvailableLabel
                            : translations.dataSync![`update-interval-${firstFeed.updateIntervalMinutes}`]
                        }
                        placement="top"
                    >
                        <Box>
                            <Typography>{translations.dataSync!.headerNextIndexScheduleAt}</Typography>
                            <Typography>
                                <ReplaceStringKeyword
                                    inputText={nextIndex}
                                    searchText="__core_mapping_link__"
                                >
                                    <Link
                                        href={'/data-configurations/core-mappings'}
                                        target="_blank"
                                    >
                                        {translations.dataSync!.coreFieldSettingLink}
                                    </Link>
                                </ReplaceStringKeyword>
                                {feedLinksStatus}</Typography>
                        </Box>
                    </Tooltip>
                    <Box>
                        <Typography>{translations.dataSync!.headerTimeZoneLabel}</Typography>
                        {currentUser?.timezoneIdentifier ? (
                            <Typography>{currentUser.timezoneIdentifier}</Typography>
                        ) : (
                            <Typography>
                                <Link
                                    href={'/my-account?tab=user-profile'}
                                >
                                    {translations.dataSync!.setTimeZoneLinkLabel}
                                </Link>
                            </Typography>
                        )}
                    </Box>
                    <Box>
                        <Typography>{translations.dataSync!.validationHeader}</Typography>
                        <Typography >
                            {
                                ({
                                    [ValidationStatus.WAITING]: translations.dataSync!.validationWaitingMessage,
                                    [ValidationStatus.RUNNING]: translations.dataSync!.validationRunningMessage,
                                    [ValidationStatus.REGEN_WAITING]: translations.dataSync!.regenerationInProgressMessage,
                                    [ValidationStatus.REGEN_RUNNING]: translations.dataSync!.regenerationInProgressMessage,
                                    [ValidationStatus.PARSER_WAITING]: translations.dataSync!.parserWaitingMessage,
                                    [ValidationStatus.PARSER_RUNNING]: translations.dataSync!.parserRunningMessage,
                                    [ValidationStatus.CS_EXPORT_WAITING]: translations.dataSync!.centralStoreExportWaitingMessage,
                                    [ValidationStatus.CS_EXPORT_PENDING]: translations.dataSync!.centralStoreExportPendingMessage,
                                    [ValidationStatus.REGEN_DONE]: translations.dataSync!.regenerationDoneWaitingValidationMessage,
                                    [ValidationStatus.REGEN_ERROR]: translations.dataSync!.regenerationErrorMessage,
                                    [ValidationStatus.ERROR]: translations.dataSync!.validationErrorMessage,
                                    [ValidationStatus.DONE]: translations.dataSync!.validationCompleteMessage,
                                } as Record<ValidationStatus, string>)[dataSyncFeed?.validationStatus]
                            }
                        </Typography>
                    </Box>
                </Box>
                <ButtonContainer>
                    <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}>
                        <AdminButton
                            variant='text'
                            endIcon={<Icons.LockOutlined />}
                            onClick={() => appDispatch(toggleOpenValidateIndexabilityStatusDialogAction(true))}
                        >
                            {translations.dataSync!.validateIndexabilityStatusButtonTitle}
                        </AdminButton>
                    </SecuredRoleBasedAccess>
                    {
                        !feedLinksStatus
                        && firstFeed?.username !== ''
                        && firstFeed?.password !== ''
                        && <Link href="/data-connectors/data-sources/">
                            <Button variant='outlined'>{translations.dataSync!.headerEditScheduleLabel}</Button>
                        </Link>
                    }
                    <IndexActionMenu />
                    <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}>
                        <ForceReIndexDialog />
                    </SecuredRoleBasedAccess>
                </ButtonContainer>
                <Dialog
                    open={openValidateIndexabilityStatusDialog}
                    title={translations.dataSync?.validateIndexabilityStatusDialogTitle}
                    onClose={closeForm}
                >
                    <ValidateIndexabilityStatusDialog />
                </Dialog>
            </Information>
        </Container>
    );
};

export default IndexingSchedule;
