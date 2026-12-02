// PROTOTYPE: new route — Generator Settings (Figma 132:2713), opened from the "Generator settings" sub-nav leaf.
// Admin only: with "Signed in as admin" off in the prototype controls, the page says so instead.
import React from 'react';
import { useTranslation } from '@/store';
import { useTweak } from '@/prototype/tweaks/tweaks';
import { rulesPageProps } from '@/prototype/rules-page-props';
import { RULES_HOME_PATH } from '@/components/ui/pages/personalization-settings/rules-home/rule-type-parts';
import AuthenticatedLayout from '@/components/layouts/AuthenticatedLayout';
import GeneratorSettings from '@/components/ui/pages/personalization-settings/generator-settings/Index';
import { NotFound } from '@/components/ui/pages/personalization-settings/rule-type/styles/Index.style';

export const getStaticProps = rulesPageProps({ path: `${RULES_HOME_PATH}/generator-settings`, featureKey: 'personalizationGeneratorSettings' });

const AdminOnly: React.FC = () => {
    const { translations } = useTranslation();
    const t = translations.personalizationGeneratorSettings!;
    return (
        <NotFound role='status'>
            <h2>{t.adminOnlyTitle}</h2>
            <p>{t.adminOnlyDescription}</p>
        </NotFound>
    );
};

export default function Page() {
    const isAdmin = useTweak('isAdmin');
    return (
        <AuthenticatedLayout>
            {isAdmin ? <GeneratorSettings /> : <AdminOnly />}
        </AuthenticatedLayout>
    );
}
