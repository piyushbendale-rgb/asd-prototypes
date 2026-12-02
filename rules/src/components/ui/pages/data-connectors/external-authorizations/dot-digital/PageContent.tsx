import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { getProvidersAction, setFormAction } from '@/store/external-authorizations/action';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import DotDigitalForm from '@/components/ui/pages/data-connectors/external-authorizations/dot-digital/DotDigitalForm';
import DotDigitalList from '@/components/ui/pages/data-connectors/external-authorizations/dot-digital/DotDigitalList';
import { Dialog } from '@/components/ui/pages/data-connectors/external-authorizations/dot-digital/styles/PageContent.style';

const PageContent: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { selectedWebsite } = useAppSelector((state: RootState) => state.websitesState);
    const { formState, isLoading, providers } = useAppSelector((state: RootState) => state.externalAuthorizationsState);
    const { translations } = useTranslation();
    const router = useRouter();

    useEffect(() => {
        if (selectedWebsite.siteId) appDispatch(getProvidersAction(ExternalConnectorTypes.DOTDIGITAL));
    }, [appDispatch, selectedWebsite]);

    useEffect(() => {
        if (selectedWebsite.siteId && !isLoading && !providers[ExternalConnectorTypes.DOTDIGITAL]) {
            appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
        }
    }, [appDispatch, selectedWebsite, isLoading, providers]);

    return (
        <PageContentLayout>
            <PageSkeleton loading={isLoading} type={skeletonType.MARKETING_PAGE_SKELETON} >
                {
                    providers[ExternalConnectorTypes.DOTDIGITAL]
                    && <DotDigitalList />
                }
                <Dialog
                    open={formState.openDialog}
                    title={
                        formState.formType === 'create'
                            ? translations.dotDigital!.createFormCreateTitle
                            : translations.dotDigital!.createFormEditTitle
                    }
                    onClose={() => {
                        if (providers[ExternalConnectorTypes.DOTDIGITAL] || formState.edited) {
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
                    <DotDigitalForm />
                </Dialog>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
