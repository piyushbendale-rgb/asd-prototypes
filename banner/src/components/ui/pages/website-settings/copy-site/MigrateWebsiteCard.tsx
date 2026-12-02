import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { setIsCreateNewWebsiteAction, setMigrateWebsiteFormAction } from '@/store/copy-site/action';
import MigrateWebsite from '@/components/ui/pages/website-settings/copy-site/migrate-website/Index';
import { Card, Dialog } from '@/components/ui/pages/website-settings/copy-site/styles/MigrateWebsiteCard.style';

const MigrateWebsiteCard: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { isCreateNewWebsite, migrateWebsiteFormState } = useAppSelector((state: RootState) => state.copySiteState);
    const openCreateForm = () => appDispatch(setMigrateWebsiteFormAction({ type: 'OPEN_CREATE_FORM' }));

    return (
        <>
            <Card>
                <Typography>{translations.copySite!.migrateWebsiteTitleText} <Icons.SyncAltOutlined /></Typography>
                <Typography>{translations.copySite!.migrateWebsiteSubTitleText}</Typography>
                <Button
                    variant='text'
                    endIcon={<Icons.SyncAltOutlined />}
                    onClick={openCreateForm}
                >
                    {translations.copySite!.migrateWebsiteButtonText}
                </Button>
            </Card>
            <Dialog
                open={migrateWebsiteFormState.openDialog}
                title={translations.copySite!.migrateWebsiteCardModel}
                onClose={() => {
                    appDispatch(setMigrateWebsiteFormAction({
                        type: migrateWebsiteFormState.edited
                            ? 'OPEN_DISCARD_DIALOG'
                            : 'CLOSE_FORM'
                    }));
                    appDispatch(setIsCreateNewWebsiteAction(migrateWebsiteFormState.edited ? isCreateNewWebsite : false));
                }}
            >
                <MigrateWebsite />
            </Dialog>
        </>
    );
};

export default MigrateWebsiteCard;
