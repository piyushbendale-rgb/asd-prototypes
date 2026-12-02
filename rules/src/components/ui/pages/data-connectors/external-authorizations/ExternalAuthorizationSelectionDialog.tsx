import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/router';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { toggleConnectorSelectionDialogAction } from '@/store/external-authorizations/action';
import { externalConnectors, ExternalConnectorsType } from '@/components/ui/pages/data-connectors/external-authorizations/constants';
import { Connector, Container, Dialog } from '@/components/ui/pages/data-connectors/external-authorizations/style/ExternalAuthorizationForm.style';

const ExternalAuthorizationSelectionDialog = () => {
    const { openConnectorSelectionDialog, providers } = useAppSelector((state: RootState) => state.externalAuthorizationsState);
    const [connector, setConnector] = useState<ExternalConnectorsType | null>(null);
    const { translations } = useTranslation();
    const router = useRouter();
    const appDispatch = useAppDispatch();

    const handleClose = () => {
        appDispatch(toggleConnectorSelectionDialogAction(false));
        setConnector(null);
    };

    return (
        <Dialog
            open={openConnectorSelectionDialog}
            title={translations.externalAuthorizations!.addExternalAuthorizationModalTitle}
            onClose={() => handleClose()}
        >
            <Box>
                <Container>
                    {externalConnectors.map((externalConnector) => {
                        return (
                            <Connector
                                key={externalConnector.value}
                                active={connector?.value === externalConnector.value}
                                disabled={Boolean(providers[externalConnector?.value]) === true}
                                onClick={() => (Boolean(providers[externalConnector?.value]) === false) && setConnector(externalConnector)}
                            >
                                <Image src={externalConnector.icon} alt={externalConnector.value} />
                                <Typography>
                                    {translations.externalAuthorizations![
                                        'addExternalAuthorization-option-' + externalConnector.value
                                    ]}
                                </Typography>
                            </Connector>
                        );
                    })}

                </Container>

                <Box data-dialog="action">
                    <Button
                        onClick={handleClose}
                        variant="outlined"
                        data-automationtestid='form-discardbutton'
                    >
                        {translations.externalAuthorizations!.addExternalAuthorizationModalDiscardButton}
                    </Button>
                    <Button
                        variant='contained'
                        onClick={() => router.push(connector?.path ?? '')}
                        data-automationtestid='form-savebutton'
                        disabled={connector === null}
                    >
                        {translations.externalAuthorizations!.addExternalAuthorizationModalSelectTypeButton}
                    </Button>
                </Box>
            </Box >
        </Dialog>
    );
};

export default ExternalAuthorizationSelectionDialog;
