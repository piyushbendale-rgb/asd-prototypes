import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { stopPolling } from '@/utils/polling';
import { PollingKeys } from '@/enums/polling-keys';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import AttentiveForm from '@/components/ui/pages/data-connectors/external-authorizations/attentive/AttentiveForm';
import AttentiveList from '@/components/ui/pages/data-connectors/external-authorizations/attentive/AttentiveList';
import { Dialog } from '@/components/ui/pages/data-connectors/external-authorizations/attentive/styles/PageContent.style';
import LinkAccountDialog from '@/components/ui/pages/data-connectors/external-authorizations/attentive/LinkAccountDialog';
import { getProvidersAction, getAttentiveByProviderAccountIdAction, setFormAction } from '@/store/external-authorizations/action';

const PageContent: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { selectedWebsite } = useAppSelector((state: RootState) => state.websitesState);
    const { formState, isLoading, providerAccountIdLoading, providers } = useAppSelector((state: RootState) => state.externalAuthorizationsState);
    const { translations } = useTranslation();
    const router = useRouter();

    useEffect(() => {
        const providerAccountId = router.query.providerAccountId;
        if (selectedWebsite.siteId) {
            appDispatch(getProvidersAction(ExternalConnectorTypes.ATTENTIVE));
            if (providerAccountId) {
                appDispatch(getAttentiveByProviderAccountIdAction(providerAccountId as string));
            }
        }
    }, [appDispatch, router, selectedWebsite, translations.externalAuthorizations]);

    useEffect(() => {
        if (selectedWebsite.siteId && !isLoading && !providerAccountIdLoading && !providers[ExternalConnectorTypes.ATTENTIVE]) {
            appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
        }
    }, [appDispatch, selectedWebsite, isLoading, providerAccountIdLoading, providers]);

    useEffect(() => {
        return () => {
            stopPolling(PollingKeys.ATTENTIVE_CSV_IMPORT_STATUS);
        };
    }, []);

    return (
        <PageContentLayout>
            <PageSkeleton loading={isLoading} type={skeletonType.MARKETING_PAGE_SKELETON} >
                {
                    providers[ExternalConnectorTypes.ATTENTIVE]
                    && <AttentiveList />
                }
                <Dialog
                    open={formState.openDialog}
                    title={
                        formState.formType === 'create'
                            ? translations.attentive!.createFormCreateTitle
                            : translations.attentive!.createFormEditTitle
                    }
                    onClose={() => {
                        if (providers[ExternalConnectorTypes.ATTENTIVE] || formState.edited) {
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
                    <AttentiveForm />
                </Dialog>
                <LinkAccountDialog />
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
