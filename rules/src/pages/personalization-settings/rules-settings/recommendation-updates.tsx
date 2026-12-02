// PROTOTYPE: new route — Recommendation Updates (sub-nav leaf).
import React from 'react';
import { rulesPageProps } from '@/prototype/rules-page-props';
import { RULES_HOME_PATH } from '@/components/ui/pages/personalization-settings/rules-home/rule-type-parts';
import AuthenticatedLayout from '@/components/layouts/AuthenticatedLayout';
import RecommendationUpdates from '@/components/ui/pages/personalization-settings/recommendation-updates/Index';

export const getStaticProps = rulesPageProps({ path: `${RULES_HOME_PATH}/recommendation-updates`, featureKey: 'personalizationRecommendationUpdates' });

export default function Page() {
    return (
        <AuthenticatedLayout>
            <RecommendationUpdates />
        </AuthenticatedLayout>
    );
}
