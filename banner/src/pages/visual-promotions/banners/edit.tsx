// PROTOTYPE: new page, Merchandising > Visual Promotions > Banners > Edit Banner (?id=<banner id>). Same page as
// Add New Banner (new.tsx); static props instead of withSSRInterceptors (no backend), so the id is read on the client.
import React from 'react';
import { pageProps } from '@/prototype/page-props';
import AuthenticatedLayout from '@/components/layouts/AuthenticatedLayout';
import BannerPage from '@/components/ui/pages/visual-promotions/banners/banner-page/Index';

export const getStaticProps = pageProps({
    path: '/visual-promotions/banners/edit',
    navPath: '/visual-promotions/banners',
    featureKey: 'banners',
    extraKeys: ['campaignEditor', 'assets'],
    pageKeys: { title: 'editPageTitle', description: 'editPageTitle', header: 'formEditTitle', subHeader: 'editPageSubHeader' },
    breadcrumbs: { segmentKeys: ['pageHeader', 'formEditTitle'], backUrl: '/visual-promotions/banners', hideBackButton: true },
});

export default function Page() {
    return (
        <AuthenticatedLayout>
            <BannerPage mode='edit' />
        </AuthenticatedLayout>
    );
}
