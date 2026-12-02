import { useAppSelector, RootState } from '@/store';
import { MigratedResourceType } from '@/enums/migrated-resource-type';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import EmptyList from '@/components/ui/pages/merchandising-reports/experiments/EmptyList';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import LegacyExperimentList from '@/components/ui/pages/merchandising-reports/experiments/LegacyExperimentList';
import { PageContainer } from '@/components/ui/pages/merchandising-reports/experiments/styles/LegacyExperiments.style';

const LegacyExperiments: React.FC<{}> = () => {
    const { reportingViewState } = useAppSelector((state: RootState) => state.reportingConfigState);
    const { resourceIdsByType } = useAppSelector((state: RootState) => state.migratedResourcesState);
    const legacyExperiments = resourceIdsByType[MigratedResourceType.EXPERIMENT] ?? [];

    return (
        <PageContentLayout>
            <PageSkeleton
                loading={reportingViewState === 'CUSTOM_DATA_LOADER_VIEW'}
                type={skeletonType.EXPERIMENT_TABLE_SKELETON}
            >
                <PageContainer>
                    {legacyExperiments.length === 0
                        ? <EmptyList type='PAST' />
                        : <LegacyExperimentList />
                    }
                </PageContainer>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default LegacyExperiments;
