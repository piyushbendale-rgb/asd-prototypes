// PROTOTYPE: new page, Merchandising > Visual Promotions > Banners > Add New Banner. A sub-page with breadcrumbs
// back to the list, as the console's data-source pages (pages/data-connectors/data-sources/csv); static props
// instead of withSSRInterceptors (no backend).
import React from 'react';
import { pageProps } from '@/prototype/page-props';
import AuthenticatedLayout from '@/components/layouts/AuthenticatedLayout';
import BannerPage from '@/components/ui/pages/visual-promotions/banners/banner-page/Index';

export const getStaticProps = pageProps({
    path: '/visual-promotions/banners/new',
    navPath: '/visual-promotions/banners',
    featureKey: 'banners',
    extraKeys: ['campaignEditor', 'assets'],
    pageKeys: { title: 'createPageTitle', description: 'createPageTitle', header: 'formCreateTitle' },
    breadcrumbs: { segmentKeys: ['pageHeader', 'formCreateTitle'], backUrl: '/visual-promotions/banners', hideBackButton: true },
});

export default function Page() {
    return (
        <AuthenticatedLayout>
            <BannerPage mode='create' />
        </AuthenticatedLayout>
    );
}
