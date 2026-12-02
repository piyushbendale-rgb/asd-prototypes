import dayjs from 'dayjs';
import { useEffect } from 'react';
import { UserRole } from '@/enums/user-roles';
import Icons from '@/components/ui/common/elements/Icons';
import { FeedFormatType } from '@/enums/feed-format-type';
import AdminButton from '@/components/ui/common/admin-button/Index';
import { toggleOpenDataSourceDialogAction } from '@/store/feeds/action';
import { getProductFiltersAction } from '@/store/product-filters/action';
import { getIndexHistoryAction } from '@/store/data-sync-etl-info/action';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import EmptyList from '@/components/ui/pages/data-connectors/data-sources/EmptyList';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import DataSourcesList from '@/components/ui/pages/data-connectors/data-sources/DataSourcesList';
import { feedFormatFeedTypes } from '@/components/ui/pages/data-connectors/data-sources/constants';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import DataSourcesSkeleton from '@/components/ui/pages/data-connectors/data-sources/DataSourcesSkeleton';
import FieldValidationAction from '@/components/ui/pages/data-connectors/data-sources/FieldValidationAction';
import { PageButtonContainer } from '@/components/ui/pages/data-connectors/data-sources/style/PageContent.style';
import DataSourcesSelectionDialog from '@/components/ui/pages/data-connectors/data-sources/DataSourcesSelectionDialog';

const DataSources: React.FC = () => {
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const selectedWebsite = useSelectedWebsite();
    const { dataSourcesConnected, isLoading, firstFeed } = useAppSelector((state: RootState) => state.feedsState);
    const { isLoading: productFiltersLoading } = useAppSelector((state: RootState) => state.productFiltersState);

    useEffect(() => {
        if (selectedWebsite.siteId && firstFeed.id) {
            appDispatch(getProductFiltersAction());
            const endDate = dayjs().format('YYYY-MM-DD');
            const startDate = dayjs().subtract(30, 'day').format('YYYY-MM-DD');
            appDispatch(getIndexHistoryAction(startDate, endDate));
        }
    }, [appDispatch, selectedWebsite, firstFeed.id]);

    return (
        <PageContentLayout>
            <DataSourcesSkeleton loading={isLoading || productFiltersLoading}>
                <>
                    <FieldValidationAction />
                    <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}>
                        <PageButtonContainer>
                            <AdminButton
                                variant='contained'
                                endIcon={<Icons.Add />}
                                onClick={() => appDispatch(toggleOpenDataSourceDialogAction(true))}
                                startIcon={<Icons.LockOutlined />}
                                data-automationtestid='addbutton'
                            >
                                {translations.dataSources!.dataSourcesAddButtonLabel}
                            </AdminButton>
                        </PageButtonContainer>
                    </SecuredRoleBasedAccess>
                    {
                        dataSourcesConnected.length > 0 || feedFormatFeedTypes[firstFeed.format as FeedFormatType]
                            ? <DataSourcesList />
                            : <EmptyList />
                    }
                    <DataSourcesSelectionDialog />
                </>
            </DataSourcesSkeleton>
        </PageContentLayout>
    );
};

export default DataSources;
