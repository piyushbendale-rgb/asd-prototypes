import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import CopyWebsite from '@/components/ui/pages/website-settings/copy-site/copy-website/Index';
import { setCopyWebsiteFormAction, setIsCreateNewWebsiteAction } from '@/store/copy-site/action';
import { Card, Dialog } from '@/components/ui/pages/website-settings/copy-site/styles/CopyWebsiteCard.style';

const CopyWebsiteCard: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { isCreateNewWebsite, copyWebsiteFormState } = useAppSelector((state: RootState) => state.copySiteState);
    const openCreateForm = () => appDispatch(setCopyWebsiteFormAction({ type: 'OPEN_CREATE_FORM' }));

    return (
        <>
            <Card>
                <Typography>{translations.copySite!.copyWebsiteTitleText} <Icons.LibraryBooksOutlined /></Typography>
                <Typography>{translations.copySite!.copyWebsiteSubTitleText}</Typography>
                <Button
                    variant='text'
                    endIcon={<Icons.LibraryBooksOutlined />}
                    onClick={openCreateForm}
                >
                    {translations.copySite!.copyWebsiteButtonText}
                </Button>
            </Card>
            <Dialog
                open={copyWebsiteFormState.openDialog}
                title={translations.copySite!.copySiteCardModelTitle}
                onClose={() => {
                    appDispatch(setCopyWebsiteFormAction({
                        type: copyWebsiteFormState.edited
                            ? 'OPEN_DISCARD_DIALOG'
                            : 'CLOSE_FORM'
                    }));
                    appDispatch(setIsCreateNewWebsiteAction(copyWebsiteFormState.edited ? isCreateNewWebsite : false));
                }}
            >
                <CopyWebsite />
            </Dialog>
        </>
    );
};

export default CopyWebsiteCard;
