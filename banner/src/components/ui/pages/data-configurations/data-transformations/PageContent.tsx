import React, { useEffect } from 'react';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Box from '@/components/ui/common/elements/layout/Box';
import { getFieldFiltersAction } from '@/store/field-filters/action';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { useAppDispatch, useAppSelector, RootState, useTranslation, useSelectedWebsite } from '@/store';
import FieldFilter from '@/components/ui/pages/data-configurations/data-transformations/field-filters/Index';
import { getProductFiltersAction, setDataTransformActiveTabIndexAction } from '@/store/product-filters/action';
import ProductFilter from '@/components/ui/pages/data-configurations/data-transformations/product-filters/Index';
import { PageContainer } from '@/components/ui/pages/data-configurations/data-transformations/styles/PageContent.style';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const fieldFiltersState = useAppSelector((state: RootState) => state.fieldFiltersState);
    const productFiltersState = useAppSelector((state: RootState) => state.productFiltersState);

    useUrlQueryUpdate();

    useEffect(() => {
        if (selectedWebsite.siteId) {
            appDispatch(getFieldFiltersAction());
            appDispatch(getProductFiltersAction());
        }
        appDispatch(setDataTransformActiveTabIndexAction());
    }, [appDispatch, selectedWebsite]);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => appDispatch(setDataTransformActiveTabIndexAction(newValue));

    return (
        <PageContentLayout>
            <PageSkeleton
                loading={fieldFiltersState.isLoading || productFiltersState.isLoading}
                type={skeletonType.ADMIN_TABLE_SKELETON}
            >
                <PageContainer>
                    <Box>
                        <Tabs value={productFiltersState.dataTransformActiveTabIndex} onChange={handleChange} aria-label="data transformations tabs">
                            <Tab data-automationtestid='tab-menu-2' label={translations.productFilters!.productFilterTitle} />
                            <Tab data-automationtestid='tab-menu-1' label={translations.fieldFilters!.fieldFilterTitle} />
                        </Tabs>
                    </Box>
                    <TabPanel value={productFiltersState.dataTransformActiveTabIndex} index={0}>
                        <ProductFilter />
                    </TabPanel>
                    <TabPanel value={productFiltersState.dataTransformActiveTabIndex} index={1}>
                        <FieldFilter />
                    </TabPanel>
                </PageContainer>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
