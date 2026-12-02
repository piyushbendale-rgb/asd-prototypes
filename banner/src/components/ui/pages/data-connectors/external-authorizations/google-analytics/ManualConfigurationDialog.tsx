import { useRouter } from 'next/router';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { Dialog } from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/style/PageContent.style';
import ManualConfigurationForm from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/ManualConfigurationForm';
import { setFormAction as setGoogleFormAction, toggleSingleConfigurationIsLoadingStateAction } from '@/store/google-analytics-settings-v2/action';

const ManualConfigurationDialog = () => {
    const router = useRouter();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { formState: googleAnalyticsFormState, singleConfigurationIsLoading } = useAppSelector((state: RootState) => state.googleAnalyticsSettingsV2State);
    const { providers, formState } = useAppSelector((state: RootState) => state.externalAuthorizationsState);

    return (
        <Dialog
            open={googleAnalyticsFormState.openDialog}
            title={translations.googleAnalyticsConfigurations!.manualConfigurationDialogTitle}
            onClose={() => {
                if (providers[ExternalConnectorTypes.GOOGLE_ANALYTICS] || formState.edited) {
                    appDispatch(setGoogleFormAction
                        (
                            {
                                type: googleAnalyticsFormState.edited
                                    ? 'OPEN_DISCARD_DIALOG'
                                    : 'CLOSE_FORM'
                            }
                        )
                    );
                } else {
                    router.push('/data-connectors/external-authorizations/');
                }
                if (!googleAnalyticsFormState.edited) {
                    appDispatch(toggleSingleConfigurationIsLoadingStateAction(true));
                }
            }
            }
        >
            {singleConfigurationIsLoading ? (
                <Skeleton variant='rectangular' width='100%' height={660} />
            ) : (
                <ManualConfigurationForm />
            )}
        </Dialog>
    );
};

export default ManualConfigurationDialog;
