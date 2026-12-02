import { Button, Typography } from '@mui/material';
import { getWindowItem } from '@/store/windowStore';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Grid from '@/components/ui/common/elements/layout/Grid';
import { ExternalAuthStatus } from '@/enums/external-auth-status';
import { setFormAction } from '@/store/external-authorizations/action';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { Container, Header, ConfigurationBox, StatusChip, WebsitesContent, WebsitesList } from '@/components/ui/pages/data-connectors/external-authorizations/klaviyo/styles/KlaviyoList.style';

const KlaviyoList: React.FC = () => {
    const { selectedWebsite } = useAppSelector((state: RootState) => state.websitesState);
    const { providers } = useAppSelector((state: RootState) => state.externalAuthorizationsState);
    const appDispatch = useAppDispatch();
    const websitesMapBySiteId = getWindowItem('websitesMapBySiteId');
    const { translations } = useTranslation();

    return (
        <Grid
            container
            spacing={1}
            data-automationtestid='list'
        >
            <Container>
                <Header>
                    <Box>{translations.klaviyo!.connectorsListKlaviyoTitle}</Box>
                    <ConfigurationBox>
                        <Box>
                            <Typography>{translations.klaviyo!.connectorsListKlaviyoWebsites}</Typography>
                            <Box>{providers[ExternalConnectorTypes.KLAVIYO]?.websites.length}</Box>
                        </Box>
                        <Box>
                            <Typography>{translations.klaviyo!.connectorsListKlaviyoStatus}</Typography>
                            <Tooltip
                                title={providers?.[ExternalConnectorTypes.KLAVIYO]?.statusMessage}
                                placement='top'
                            >
                                <Box>
                                    <StatusChip
                                        size='small'
                                        icon={<Icons.InfoOutlined />}
                                        label={translations.klaviyo?.[`status-${providers[ExternalConnectorTypes.KLAVIYO]?.status}`]}
                                        color={(() => {
                                            switch (providers?.[ExternalConnectorTypes.KLAVIYO]?.status) {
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
                            {translations.klaviyo!.connectorsListKlaviyoManageButtonLabel}
                        </Button>
                    </ConfigurationBox>

                </Header>
                <WebsitesContent>
                    <Typography>{translations.klaviyo!.connectorsTableColumnWebsites}</Typography>
                    <Box>
                        {
                            ([...(providers[ExternalConnectorTypes.KLAVIYO]?.websites || [])])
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
                                                && <Typography>{translations.klaviyo!.connectorsTableColumnRestricted}</Typography>
                                            }
                                        </WebsitesList>
                                    );
                                })
                        }
                    </Box>
                </WebsitesContent>
            </Container>

        </Grid>
    );
};

export default KlaviyoList;
