// PROTOTYPE: modified from management-console@01ecf895d (src/pages/personalization-settings/rules-settings/index.tsx)
// — no SSR auth interceptor (there is no backend); renders the new Recommendation Rules home page.
import React from 'react';
import { rulesPageProps } from '@/prototype/rules-page-props';
import { RULES_HOME_PATH } from '@/components/ui/pages/personalization-settings/rules-home/rule-type-parts';
import AuthenticatedLayout from '@/components/layouts/AuthenticatedLayout';
import RulesHome from '@/components/ui/pages/personalization-settings/rules-home/Index';

export const getStaticProps = rulesPageProps({ path: RULES_HOME_PATH, featureKey: 'personalizationRulesHome' });

export default function Page() {
    return (
        <AuthenticatedLayout>
            <RulesHome />
        </AuthenticatedLayout>
    );
}
