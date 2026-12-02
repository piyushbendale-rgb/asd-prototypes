// PROTOTYPE: new page, Merchandising > Visual Promotions > Banners. Laid out like the Badges page
// (pages/visual-promotions/badges); static props instead of withSSRInterceptors (no backend).
import React from 'react';
import { pageProps } from '@/prototype/page-props';
import Banners from '@/components/ui/pages/visual-promotions/banners/Index';
import AuthenticatedLayout from '@/components/layouts/AuthenticatedLayout';

export const getStaticProps = pageProps({
    path: '/visual-promotions/banners',
    featureKey: 'banners',
    extraKeys: ['campaignEditor'],
    // Merchandising > Banners, like the Recommendation Rules home's breadcrumb. No back arrow on a top-level page.
    breadcrumbs: { segmentKeys: ['breadcrumbParent', 'pageHeader'], backUrl: '/visual-promotions/banners', hideBackButton: true },
});

export default function Page() {
    return (
        <AuthenticatedLayout>
            <Banners />
        </AuthenticatedLayout>
    );
}
