import { toggleIsLoadingAction } from '@/store/product-filters/action';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { setGAManageRecordFormAction } from '@/store/google-analytics-settings-v2/action';
import { Dialog } from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/style/PageContent.style';
import ManageRecordIdentifierForm from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/ManageRecordIdentifierForm';

const ManageRecordIdentifierDialog = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { isLoading: googleAnalyticsRecordLoading } = useAppSelector((state: RootState) => state.productFiltersState);
    const { gaManageRecordFormState: googleAnalyticsManageRecordFormSate } = useAppSelector((state: RootState) => state.googleAnalyticsSettingsV2State);

    return (
        <Dialog
            open={googleAnalyticsManageRecordFormSate.openDialog}
            title={translations.googleAnalyticsConfigurations!.manualConfigurationDialogTitle}
            onClose={() => {
                appDispatch(setGAManageRecordFormAction
                    (
                        {
                            type: googleAnalyticsManageRecordFormSate.edited
                                ? 'OPEN_DISCARD_DIALOG'
                                : 'CLOSE_FORM'
                        }
                    )
                );
                if (!googleAnalyticsManageRecordFormSate.edited) {
                    appDispatch(toggleIsLoadingAction(true));
                }
            }
            }
        >
            {googleAnalyticsRecordLoading
                ? <Skeleton variant='rectangular' width='100%' height={600} />
                : <ManageRecordIdentifierForm />
            }
        </Dialog>
    );
};

export default ManageRecordIdentifierDialog;
