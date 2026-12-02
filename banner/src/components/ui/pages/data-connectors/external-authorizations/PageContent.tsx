import { useEffect } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import EmptyList from '@/components/ui/pages/data-connectors/external-authorizations/EmptyList';
import { getGoogleAnalyticsSettingsV2Action } from '@/store/google-analytics-settings-v2/action';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { getProvidersAction, toggleConnectorSelectionDialogAction } from '@/store/external-authorizations/action';
import { PageButtonContainer } from '@/components/ui/pages/data-connectors/external-authorizations/style/PageContent.style';
import ExternalAuthorizationList from '@/components/ui/pages/data-connectors/external-authorizations/ExternalAuthorizationList';
import ExternalAuthorizationSelectionDialog from '@/components/ui/pages/data-connectors/external-authorizations/ExternalAuthorizationSelectionDialog';

const ExternalAuth: React.FC = () => {
    const { externalAuthorizationConnectorConnected } = useAppSelector((state: RootState) => state.externalAuthorizationsState);
    const selectedWebsite = useSelectedWebsite();
    const { isLoading } = useAppSelector((state: RootState) => state.googleAnalyticsSettingsV2State);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();

    useEffect(() => {
        if (selectedWebsite.siteId) {
            appDispatch(getGoogleAnalyticsSettingsV2Action());
            appDispatch(getProvidersAction());
        }
    }, [appDispatch, selectedWebsite]);

    return (
        <PageContentLayout>
            <PageSkeleton loading={isLoading} type={skeletonType.TABLE_SKELETON}>
                <>
                    <PageButtonContainer>
                        <Button
                            variant='contained'
                            endIcon={<Icons.Add />}
                            onClick={() => appDispatch(toggleConnectorSelectionDialogAction(true))}
                            data-automationtestid='addbutton'
                        >
                            {translations.externalAuthorizations!.externalAuthorizationAddButtonLabel}
                        </Button>
                    </PageButtonContainer>
                    {
                        externalAuthorizationConnectorConnected.length > 0
                            ? <ExternalAuthorizationList />
                            : <EmptyList />
                    }
                    <ExternalAuthorizationSelectionDialog />
                </>
            </PageSkeleton>
        </PageContentLayout>

    );
};

export default ExternalAuth;
