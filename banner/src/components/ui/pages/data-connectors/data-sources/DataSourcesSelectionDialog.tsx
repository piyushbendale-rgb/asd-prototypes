import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { FeedFormatType } from '@/enums/feed-format-type';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import OverrideDialog from '@/components/ui/common/action-dialog/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { setIfAtDataSourceOverridedAction, toggleOpenDataSourceDialogAction } from '@/store/feeds/action';
import { dataSources, DataSourcesType } from '@/components/ui/pages/data-connectors/data-sources/constants';
import { Connector, Dialog, Container } from '@/components/ui/pages/data-connectors/data-sources/style/DataSourcesSelectionDialog.style';

const DataSourcesSelectionDialog = () => {
    const { openDataSourceDialog } = useAppSelector((state: RootState) => state.feedsState);
    const [dataSource, setDataSource] = useState<DataSourcesType | null>(null);
    const [isOpenOverrideDialog, setIsOpenOverrideDialog] = useState<boolean>(false);
    const { firstFeed } = useAppSelector((state: RootState) => state.feedsState);
    const { translations } = useTranslation();
    const router = useRouter();
    const appDispatch = useAppDispatch();

    const handleClose = () => {
        appDispatch(toggleOpenDataSourceDialogAction(false));
        setDataSource(null);
    };

    const handleSelectSource = () => {
        if (
            dataSource?.value === FeedFormatType.SUPPLEMENTAL ||
            !firstFeed ||
            Object.keys(firstFeed).length === 0
            || (firstFeed?.username === '' && firstFeed?.password === '' && !firstFeed?.format)
        ) {
            router.push(dataSource?.path ?? '');
        } else {
            setIsOpenOverrideDialog(true);
        }
    };

    const handleOverrideClose = () => {
        setIsOpenOverrideDialog(false);
    };

    const handleOverride = () => {
        appDispatch(setIfAtDataSourceOverridedAction(true));
        handleOverrideClose();
        handleClose();
        router.push(dataSource?.path ?? '');
    };

    return (
        <>
            <Dialog
                open={openDataSourceDialog}
                title={translations.dataSources!.dataSourceDialogTitle}
                onClose={() => handleClose()}
            >
                <Container>
                    {dataSources.map((source) => {
                        return (
                            <Connector
                                key={source.value}
                                active={source?.value === dataSource?.value}
                                disabled={source.disableConnector}
                                onClick={() => !source.disableConnector && setDataSource(source)}
                            >
                                <Box>
                                    <Image src={source.img} alt={source.value} />
                                </Box>
                                <Typography>
                                    {translations.dataSources![
                                        'dataSources-option-' + source.value
                                    ]}
                                </Typography>
                            </Connector>
                        );
                    })}
                </Container>
                <Box data-dialog="action">
                    <Button
                        variant="outlined"
                        onClick={handleClose}
                        data-automationtestid='form-discardbutton'
                    >
                        {translations.dataSources!.addDataSourcesConnectorDiscardButton}
                    </Button>
                    <Button
                        variant='contained'
                        disabled={dataSource === null}
                        data-automationtestid='form-savebutton'
                        onClick={handleSelectSource}
                    >
                        {translations.dataSources!.addDataSourcesConnectorSelectTypeButton}
                    </Button>
                </Box>
            </Dialog>
            <OverrideDialog
                loading={false}
                openDialog={isOpenOverrideDialog}
                handleClose={handleOverrideClose}
                handleAction={handleOverride}
                title={translations.dataSources!.OverrideDialogConnectorTitle}
                disagreeText={translations.dataSources!.OverrideDialogConnectorDiscardButton}
                agreeText={translations.dataSources!.OverrideDialogConnectorSelectTypeButton}
                confirmationText={translations.dataSources!.OverrideDialogConnectorconfirmationText}
            />
        </>
    );
};

export default DataSourcesSelectionDialog;
