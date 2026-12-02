import { useState } from 'react';
import { Button, Typography } from '@mui/material';
import { getWindowItem } from '@/store/windowStore';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Grid from '@/components/ui/common/elements/layout/Grid';
import { ExternalAuthStatus } from '@/enums/external-auth-status';
import ActionDialog from '@/components/ui/common/action-dialog/Index';
import { setFormAction } from '@/store/external-authorizations/action';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { AttentiveCustomerDataStatus } from '@/enums/attentive-customer-data-status';
import { setUploadFormAction } from '@/store/external-authorizations/personalization-action';
import { Dialog } from '@/components/ui/pages/search-optimizations/redirects/styles/PageContent.style';
import UploadForm from '@/components/ui/pages/data-connectors/external-authorizations/attentive/Uploadform';
import { CSVHeader, CSVConfigurationBox, Container, Header, ConfigurationBox, StatusChip, WebsitesContent, WebsitesList } from '@/components/ui/pages/data-connectors/external-authorizations/attentive/styles/AttentiveList.style';

const AttentiveList: React.FC = () => {
    const { selectedWebsite } = useAppSelector((state: RootState) => state.websitesState);
    const { providers, uploadFormState, attentiveCSVStatus, attentiveCSVStatusLoading } = useAppSelector((state: RootState) => state.externalAuthorizationsState);
    const appDispatch = useAppDispatch();
    const websitesMapBySiteId = getWindowItem('websitesMapBySiteId');
    const { translations } = useTranslation();
    const handleClose = () => appDispatch(setUploadFormAction({ type: 'CLOSE_FORM' }));
    const [recordWarningDialog, setRecordWarningDialog] = useState(false);
    const handleWarningClose = () => setRecordWarningDialog(false);
    const handleWarningSuccess = () => {
        appDispatch(setUploadFormAction({ type: 'OPEN_FORM' }));
        handleWarningClose();
    };

    return (
        <Grid
            container
            spacing={1}
            data-automationtestid='list'
        >
            <Container>
                <Header>
                    <Box>{translations.attentive!.connectorsListAttentiveTitle}</Box>
                    <ConfigurationBox>
                        <Box>
                            <Typography>{translations.attentive!.connectorsListAttentiveWebsites}</Typography>
                            <Box>{providers[ExternalConnectorTypes.ATTENTIVE]?.websites.length}</Box>
                        </Box>
                        <Box>
                            <Typography>{translations.attentive!.connectorsListAttentiveStatus}</Typography>
                            <Tooltip
                                title={providers?.[ExternalConnectorTypes.ATTENTIVE]?.statusMessage}
                                placement='top'
                            >
                                <Box>
                                    <StatusChip
                                        size='small'
                                        icon={<Icons.InfoOutlined />}
                                        label={translations.attentive?.[`status-${providers[ExternalConnectorTypes.ATTENTIVE]?.status}`]}
                                        color={(() => {
                                            switch (providers?.[ExternalConnectorTypes.ATTENTIVE]?.status) {
                                                case ExternalAuthStatus.AUTHORIZED: return 'success';
                                                case ExternalAuthStatus.PENDING: return 'warning';
                                                case ExternalAuthStatus.ERROR: return 'error';
                                                case ExternalAuthStatus.REVOKED: return 'error';
                                                case ExternalAuthStatus.DENIED: return 'error';
                                                default: return 'default';
                                            }
                                        })()}
                                    />
                                </Box>
                            </Tooltip>
                        </Box>
                        <Button
                            onClick={() => appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }))}
                            variant='outlined'
                        >
                            {translations.attentive!.connectorsListAttentiveManageButtonLabel}
                        </Button>
                    </ConfigurationBox>
                </Header>
                {providers?.[ExternalConnectorTypes.ATTENTIVE]?.status === ExternalAuthStatus.AUTHORIZED
                    && <CSVHeader>
                        <CSVConfigurationBox>
                            <Box sx={{ p: '0' }}>
                                <Typography>{translations.attentive!.attentiveCSVRecordsCounts}</Typography>
                                <Box>
                                    {!attentiveCSVStatusLoading
                                        ? (
                                            <Typography variant='body2'>
                                                {attentiveCSVStatus.customerCount || '0'}
                                            </Typography>
                                        ) : (
                                            <Skeleton width={40} height={25} />
                                        )
                                    }
                                </Box>
                            </Box>
                            <Box>
                                <Typography>{translations.attentive!.attentiveCSVRecordsStatus}</Typography>
                                {!attentiveCSVStatusLoading
                                    ? (
                                        <StatusChip
                                            size='small'
                                            label={translations.attentive?.[`attentiveCSVRecordsStatus-${attentiveCSVStatus?.processingCustomerData}`]}
                                            color={(() => {
                                                switch (attentiveCSVStatus?.processingCustomerData) {
                                                    case AttentiveCustomerDataStatus.PROCESSED: return 'success';
                                                    case AttentiveCustomerDataStatus.UNINITIALIZED: return 'warning';
                                                    case AttentiveCustomerDataStatus.PROCESSING: return 'warning';
                                                    case AttentiveCustomerDataStatus.QUEUED: return 'warning';
                                                    case AttentiveCustomerDataStatus.REVOKING: return 'warning';
                                                    case AttentiveCustomerDataStatus.ERROR: return 'error';
                                                    default: return 'default';
                                                }
                                            })()}
                                        />
                                    ) : (
                                        <Skeleton width={60} height={26} />
                                    )
                                }
                            </Box>
                            <Button
                                onClick={() => {
                                    if (attentiveCSVStatus?.customerCount > 0
                                        || attentiveCSVStatus?.processingCustomerData === AttentiveCustomerDataStatus.QUEUED) {
                                        setRecordWarningDialog(true);
                                    } else {
                                        appDispatch(setUploadFormAction({ type: 'OPEN_FORM' }));
                                    }
                                }}
                                variant='text'
                            >
                                {translations.attentive!.attentiveCSVRecordsDialogButton}
                            </Button>
                        </CSVConfigurationBox>
                    </CSVHeader>
                }
                <WebsitesContent>
                    <Typography>{translations.attentive!.connectorsTableColumnWebsites}</Typography>
                    <Box>
                        {
                            ([...(providers[ExternalConnectorTypes.ATTENTIVE]?.websites || [])])
                                .sort((a, b) => {
                                    if (a.siteId === selectedWebsite?.siteId) return -1;
                                    if (b.siteId === selectedWebsite?.siteId) return 1;
                                    return 0;
                                }).map((website) => {
                                    return (
                                        <WebsitesList
                                            key={website.siteId}
                                            isRestricted={!websitesMapBySiteId?.[website.siteId]}
                                        >
                                            <Typography>{websitesMapBySiteId?.[website.siteId]?.domainName ?? website.name}</Typography>
                                            {
                                                !websitesMapBySiteId?.[website.siteId]
                                                && <Typography>{translations.attentive!.connectorsTableColumnRestricted}</Typography>
                                            }
                                        </WebsitesList>
                                    );
                                })
                        }
                    </Box>
                </WebsitesContent>
                <Dialog
                    open={uploadFormState.openDialog}
                    title={translations.attentive!.attentiveCSVRecordsDialogTitle}
                    onClose={handleClose}
                >
                    <UploadForm />
                </Dialog>
                {/* Warning DIALOG */}
                <ActionDialog
                    loading={false}
                    openDialog={recordWarningDialog}
                    handleClose={handleWarningClose}
                    handleAction={handleWarningSuccess}
                    title={translations.attentive!.csvRecordWarningDialogTitle}
                    agreeText={translations.attentive!.csvRecordWarningDialogAgreeText}
                    disagreeText={translations.attentive!.csvRecordWarningDialogDisagreeText}
                    confirmationText={translations.attentive!.csvRecordWarningDialogConfirmationText}
                />
            </Container>
        </Grid>
    );
};

export default AttentiveList;
