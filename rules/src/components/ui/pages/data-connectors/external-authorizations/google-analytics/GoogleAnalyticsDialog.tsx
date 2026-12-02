import { useRouter } from 'next/router';
import { setFormAction } from '@/store/external-authorizations/action';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { Dialog } from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/style/PageContent.style';
import GoogleAnalyticsForm from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/GoogleAnalyticsForm';

const GoogleAnalyticsDialog = () => {
    const router = useRouter();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { providers, formState } = useAppSelector((state: RootState) => state.externalAuthorizationsState);

    return (
        <Dialog
            open={formState.openDialog}
            title={
                formState.formType === 'create'
                    ? translations.googleAnalyticsConfigurations!.createFormCreateTitle
                    : translations.googleAnalyticsConfigurations!.createFormEditTitle
            }
            onClose={() => {
                if (providers[ExternalConnectorTypes.GOOGLE_ANALYTICS] || formState.edited) {
                    appDispatch(setFormAction
                        (
                            {
                                type: formState.edited
                                    ? 'OPEN_DISCARD_DIALOG'
                                    : 'CLOSE_FORM'
                            }
                        )
                    );
                } else {
                    router.push('/data-connectors/external-authorizations/');
                }
            }
            }
        >
            <GoogleAnalyticsForm />
        </Dialog>
    );
};

export default GoogleAnalyticsDialog;
