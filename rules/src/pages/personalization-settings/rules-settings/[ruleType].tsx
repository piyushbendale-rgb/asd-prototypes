// PROTOTYPE: new route — one page per rule type (/personalization-settings/rules-settings/excluded-products …).
// Static routes in this folder (similarity-settings, generator-settings, recommendation-updates) win over this one.
// Every known rule type is built ahead of time; any other slug is rendered on first request and shows "not found".
import React from 'react';
import { GetStaticPaths } from 'next';
import { useRouter } from 'next/router';
import { rulesPageProps } from '@/prototype/rules-page-props';
import AuthenticatedLayout from '@/components/layouts/AuthenticatedLayout';
import RuleTypePage from '@/components/ui/pages/personalization-settings/rule-type/Index';
import { findRuleType, RULE_TYPE_SLUGS, RULES_HOME_PATH } from '@/components/ui/pages/personalization-settings/rules-home/rule-type-parts';

export const getStaticPaths: GetStaticPaths = async () => ({
    paths: Object.values(RULE_TYPE_SLUGS).map((ruleType) => ({ params: { ruleType } })),
    fallback: 'blocking',
});

export const getStaticProps = rulesPageProps({
    path: (params) => `${RULES_HOME_PATH}/${String(params.ruleType ?? '')}`,
    featureKey: 'personalizationRuleType',
    extraKeys: ['personalizationRulesHome'],
    titleOf: (translations, params) => {
        const found = findRuleType(String(params.ruleType ?? ''));
        const name = found && translations.personalizationRulesHome?.[`${found.ruleType.key}Name`];
        return name ? `${name} | Athos Console` : undefined;
    },
});

export default function Page() {
    const router = useRouter();
    return (
        <AuthenticatedLayout>
            <RuleTypePage slug={String(router.query.ruleType ?? '')} />
        </AuthenticatedLayout>
    );
}
