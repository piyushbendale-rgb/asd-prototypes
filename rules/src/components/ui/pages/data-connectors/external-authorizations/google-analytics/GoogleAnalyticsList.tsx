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
import MenuAction from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/MenuAction';
import { ConfigurationBox, Container, Header, StatusChip, WebsitesContent, WebsitesList } from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/style/GoogleAnalyticsList.style';

const GoogleAnalyticsList: React.FC = () => {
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
                    <Box>{translations.googleAnalyticsConfigurations!.connectorsListKlaviyoTitle}</Box>
                    <ConfigurationBox>
                        <Box>
                            <Typography>{translations.googleAnalyticsConfigurations!.connectorsListKlaviyoWebsites}</Typography>
                            <Box>{providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.websites.length}</Box>
                        </Box>
                        <Box>
                            <Typography>{translations.googleAnalyticsConfigurations!.connectorsListKlaviyoStatus}</Typography>
                            <Tooltip
                                title={providers?.[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.statusMessage}
                                placement='top'
                            >
                                <Box>
                                    <StatusChip
                                        size='small'
                                        icon={<Icons.InfoOutlined />}
                                        label={translations.googleAnalyticsConfigurations?.[`status-${providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.status}`]}
                                        color={(() => {
                                            switch (providers?.[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.status) {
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
                            {translations.googleAnalyticsConfigurations!.connectorsListKlaviyoManageButtonLabel}
                        </Button>

                    </ConfigurationBox>

                </Header>
                <WebsitesContent>
                    <Typography>{translations.googleAnalyticsConfigurations!.connectorsTableColumnWebsites}</Typography>
                    <Box>
                        {
                            ([...(providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.websites || [])])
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
                                                && <Typography>{translations.googleAnalyticsConfigurations!.connectorsTableColumnRestricted}</Typography>
                                            }
                                            {websitesMapBySiteId?.[website.siteId] && <MenuAction websiteId={website.siteId} />}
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

export default GoogleAnalyticsList;
