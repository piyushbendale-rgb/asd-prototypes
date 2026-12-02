// PROTOTYPE: new route — Similarity Settings, opened from "Manage" on the Recommendation Rules home
// and from the "Similarity" leaf in the Personalization sub-nav.
import React from 'react';
import { rulesPageProps } from '@/prototype/rules-page-props';
import { RULES_HOME_PATH } from '@/components/ui/pages/personalization-settings/rules-home/rule-type-parts';
import AuthenticatedLayout from '@/components/layouts/AuthenticatedLayout';
import SimilaritySettings from '@/components/ui/pages/personalization-settings/similarity-settings/Index';

export const getStaticProps = rulesPageProps({ path: `${RULES_HOME_PATH}/similarity-settings`, featureKey: 'personalizationSimilaritySettings' });

export default function Page() {
    return (
        <AuthenticatedLayout>
            <SimilaritySettings />
        </AuthenticatedLayout>
    );
}
