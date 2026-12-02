import { Button, Typography } from '@mui/material';
import { getWindowItem } from '@/store/windowStore';
import Box from '@/components/ui/common/elements/layout/Box';
import Grid from '@/components/ui/common/elements/layout/Grid';
import { setFormAction } from '@/store/external-authorizations/action';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { Container, Header, ConfigurationBox, StatusChip, WebsitesContent, WebsitesList } from '@/components/ui/pages/data-connectors/external-authorizations/yotpo/styles/YotpoList.style';
import Icons from '@/components/ui/common/elements/Icons';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';

const YotpoList: React.FC = () => {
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
                    <Box>{translations.yotpo!.connectorsListKlaviyoTitle}</Box>
                    <ConfigurationBox>
                        <Box>
                            <Typography>{translations.yotpo!.connectorsListKlaviyoWebsites}</Typography>
                            <Box>{providers[ExternalConnectorTypes.YOTPO]?.websites.length}</Box>
                        </Box>
                        <Box>
                            <Typography>{translations.yotpo!.connectorsListKlaviyoStatus}</Typography>
                            <Tooltip
                                title={providers?.[ExternalConnectorTypes.YOTPO]?.statusMessage}
                                placement='top'
                            >
                                <Box>
                                    <StatusChip
                                        size='small'
                                        icon={<Icons.InfoOutlined />}
                                        label={providers[ExternalConnectorTypes.YOTPO]?.status}
                                        color={
                                            providers[ExternalConnectorTypes.YOTPO]?.status === 'pending'
                                                ? 'warning'
                                                : 'success'
                                        }
                                    />
                                </Box>
                            </Tooltip>
                        </Box>
                        <Button
                            onClick={() => appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }))}
                            variant='outlined'
                        >
                            {translations.yotpo!.connectorsListKlaviyoManageButtonLabel}
                        </Button>
                    </ConfigurationBox>

                </Header>
                <WebsitesContent>
                    <Typography>{translations.yotpo!.connectorsTableColumnWebsites}</Typography>
                    <Box>
                        {
                            ([...(providers[ExternalConnectorTypes.YOTPO]?.websites || [])])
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
                                                && <Typography>{translations.yotpo!.connectorsTableColumnRestricted}</Typography>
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

export default YotpoList;
