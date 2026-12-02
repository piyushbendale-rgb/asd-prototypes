import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { setMerchandisingImportFormAction } from '@/store/copy-site/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import MerchandisingImport from '@/components/ui/pages/website-settings/copy-site/merchandising-import/Index';
import { Card, Dialog } from '@/components/ui/pages/website-settings/copy-site/styles/MerchandisingImportCard.style';

const MerchandisingImportCard: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const { merchandisingImportFormState } = useAppSelector((state: RootState) => state.copySiteState);
    const openCreateForm = () => appDispatch(setMerchandisingImportFormAction({ type: 'OPEN_CREATE_FORM' }));

    return (
        <>
            <Card>
                <Typography>{translations.copySite!.importMerchandisingAndPersonalizationDataTitleText} <Icons.TrackChangesOutlined /></Typography>
                <Typography>{translations.copySite!.importMerchandisingAndPersonalizationDataSubTitleText}</Typography>
                <Button
                    variant='text'
                    endIcon={<Icons.TrackChangesOutlined />}
                    onClick={openCreateForm}
                >
                    {translations.copySite!.importMerchandisingAndPersonalizationDataButtonText}
                </Button>
            </Card>
            <Dialog
                open={merchandisingImportFormState.openDialog}
                title={translations.copySite!.merchandisingImportCardModel}
                onClose={() => {
                    appDispatch(setMerchandisingImportFormAction({
                        type: merchandisingImportFormState.edited
                            ? 'OPEN_DISCARD_DIALOG'
                            : 'CLOSE_FORM'
                    }));
                }}
            >
                <MerchandisingImport />
            </Dialog>
        </>
    );
};

export default MerchandisingImportCard;
