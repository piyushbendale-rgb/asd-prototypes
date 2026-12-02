import dayjs from 'dayjs';
import React from 'react';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container, Header, Content } from '@/components/ui/pages/dashboard/styles/CatalogSyncCard.style';

const CatalogSyncCard: React.FC = () => {
    const { translations, locale } = useTranslation();
    const { dataSyncFeed } = useAppSelector((state: RootState) => state.feedsState);
    const { activeIndexHistory } = useAppSelector((state: RootState) => state.dataSyncEtlInfoState);

    return (
        <Container>
            <Header>
                <Typography>
                    {translations.dashboard!.catalogAndDataSyncHeader}
                </Typography>
                <Link href={'/data-sync'}>
                    <Icons.ArrowOutwardOutlined />
                </Link>
            </Header>
            <Content>
                <Box>
                    <Typography>
                        {translations.dashboard!.currentIndexSize}
                    </Typography>
                    <Typography>
                        {Number(activeIndexHistory?.indexRecordCount ?? 0).toLocaleString(locale)}
                    </Typography>
                    <Typography>
                        {translations.dashboard!.catalogAndDataSyncDataFileSizeLabel} {Number(activeIndexHistory?.sourceRecordCount ?? 0).toLocaleString(locale)}
                    </Typography>
                </Box>
                <Box>
                    <Typography>{translations.dashboard!.catalogSynLog}</Typography>
                    <Typography>
                        {translations.dashboard!.catalogSynLastSync}
                        {' '}
                        {
                            (
                                dataSyncFeed?.lastIndexed
                                && (dataSyncFeed?.lastIndexed !== '0001-01-01T00:00:00Z')
                            )
                                ? dayjs(dataSyncFeed?.lastIndexed).format('M/D/YYYY [at] h:mm A')
                                : '-'
                        }
                    </Typography>
                    <Typography>
                        {translations.dashboard!.catalogSynNextSync}
                        {' '}
                        {
                            (
                                dataSyncFeed?.nextIndexTime
                                && (dataSyncFeed?.nextIndexTime !== '0001-01-01T00:00:00Z')
                            )
                                ? dayjs(dataSyncFeed?.nextIndexTime).format('M/D/YYYY [at] h:mm A')
                                : '-'
                        }
                    </Typography>
                </Box>
            </Content>
        </Container>
    );
};

export default CatalogSyncCard;
