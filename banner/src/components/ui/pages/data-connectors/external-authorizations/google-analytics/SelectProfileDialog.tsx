import { useRouter } from 'next/router';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import SelectProfileForm from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/SelectProfileForm';
import { Dialog } from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/style/SelectProfileDialog.style';
import { setOpenSetProfileDialogAction, toggleSingleConfigurationIsLoadingStateAction } from '@/store/google-analytics-settings-v2/action';

const SelectProfileDialog = () => {
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const router = useRouter();
    const { openSetProfileDialog, singleConfigurationIsLoading } = useAppSelector((state: RootState) => state.googleAnalyticsSettingsV2State);

    const handleClose = () => {
        appDispatch(setOpenSetProfileDialogAction(false));
        router.replace(
            router.pathname,
            undefined,
            { shallow: true }
        );
    };

    return (
        <Dialog
            open={openSetProfileDialog}
            title={translations.googleAnalyticsConfigurations!.selectProfileDialogTitle}
            onClose={() => {
                handleClose();
                appDispatch(toggleSingleConfigurationIsLoadingStateAction(true));
            }}
        >
            {singleConfigurationIsLoading ? (
                <Skeleton variant="rectangular" width="100%" height={490} />
            ) : (
                <SelectProfileForm />
            )}

        </Dialog>
    );
};

export default SelectProfileDialog;
