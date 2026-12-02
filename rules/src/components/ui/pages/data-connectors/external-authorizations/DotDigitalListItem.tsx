import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { ExternalAuthStatus } from '@/enums/external-auth-status';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { Connectors, StatusChip, InfoBox, FirstBox, SecondBox } from '@/components/ui/pages/data-connectors/external-authorizations/style/ExternalAuthListItem.style';

const DotDigitalListItem = () => {
    const { translations } = useTranslation();
    const { providers } = useAppSelector((state: RootState) => state.externalAuthorizationsState);

    return (
        <Connectors>
            <FirstBox>
                <InfoBox>
                    <Typography>{translations.externalAuthorizations!.dotDigitalTitle}</Typography>
                </InfoBox>
                <InfoBox>
                    <Typography>{translations.externalAuthorizations!.dotDigitalSubtitle}</Typography>
                    <Typography>{providers?.[ExternalConnectorTypes.DOTDIGITAL]?.websites.length}</Typography>
                </InfoBox>
                <InfoBox>
                    <Typography>Status</Typography>
                    <Tooltip
                        title={providers?.[ExternalConnectorTypes.DOTDIGITAL]?.statusMessage}
                        placement='top'
                    >
                        <Box>
                            <StatusChip
                                size='small'
                                icon={<Icons.InfoOutlined />}
                                label={translations.externalAuthorizations?.[`status-${providers[ExternalConnectorTypes.DOTDIGITAL]?.status}`]}
                                color={(() => {
                                    switch (providers?.[ExternalConnectorTypes.DOTDIGITAL]?.status) {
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
                    <Link href={'/data-connectors/external-authorizations/dot-digital'}>
                        <Button variant='text'>{translations.externalAuthorizations!.listManageConnectionButtonLabel}</Button>
                    </Link>
                </InfoBox>
            </SecondBox>
        </Connectors>
    );
};

export default DotDigitalListItem;
