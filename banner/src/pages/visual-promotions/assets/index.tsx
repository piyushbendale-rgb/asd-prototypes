// PROTOTYPE: new page, Merchandising > Visual Promotions > Assets. Laid out like the Banners page; static props
// instead of withSSRInterceptors (no backend).
import React from 'react';
import { pageProps } from '@/prototype/page-props';
import Assets from '@/components/ui/pages/visual-promotions/assets/Index';
import AuthenticatedLayout from '@/components/layouts/AuthenticatedLayout';

export const getStaticProps = pageProps({
    path: '/visual-promotions/assets',
    featureKey: 'assets',
    extraKeys: ['campaignEditor'],
    breadcrumbs: { segmentKeys: ['breadcrumbParent', 'pageHeader'], backUrl: '/visual-promotions/assets', hideBackButton: true },
});

export default function Page() {
    return (
        <AuthenticatedLayout>
            <Assets />
        </AuthenticatedLayout>
    );
}
