// import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { ExternalAuthStatus } from '@/enums/external-auth-status';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { Connectors, StatusChip, InfoBox, FirstBox, SecondBox } from '@/components/ui/pages/data-connectors/external-authorizations/style/ExternalAuthListItem.style';

const YotpoListItem = () => {
    const { translations } = useTranslation();
    const { providers } = useAppSelector((state: RootState) => state.externalAuthorizationsState);

    return (
        <Connectors>
            <FirstBox>
                <InfoBox>
                    <Typography>{translations.externalAuthorizations!.yotpoTitle}</Typography>
                </InfoBox>
                <InfoBox>
                    <Typography>{translations.externalAuthorizations!.yotpoSubtitle}</Typography>
                    <Typography>{providers?.[ExternalConnectorTypes.YOTPO]?.websites.length}</Typography>
                </InfoBox>
                <InfoBox>
                    <Typography>Status</Typography>
                    <Tooltip
                        title={providers?.[ExternalConnectorTypes.YOTPO]?.statusMessage}
                        placement='top'
                    >
                        <Box>
                            <StatusChip
                                size='small'
                                icon={<Icons.InfoOutlined />}
                                label={translations.externalAuthorizations?.[`status-${providers[ExternalConnectorTypes.YOTPO]?.status}`]}
                                color={(() => {
                                    switch (providers?.[ExternalConnectorTypes.YOTPO]?.status) {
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
                </InfoBox>
            </FirstBox>
            <SecondBox>
                <InfoBox>
                    {/* TODO: Enable once Yotpo Integration is completed */}
                    {/* <Link href={'/data-connectors/external-authorizations/yotpo'} > */}
                    <Button disabled variant='text'>{translations.externalAuthorizations!.listManageConnectionButtonLabel}</Button>
                    {/* </Link> */}
                </InfoBox>
            </SecondBox>
        </Connectors>
    );
};

export default YotpoListItem;
