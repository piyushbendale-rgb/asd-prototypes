import React from 'react';
import { useSearchConfigurations } from '@/store';
import ImplementationType from '@/enums/implementation-type';
import SearchConfigurationName from '@/enums/search-configuration-name';
import DetailsProfileName from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/details/DetailsProfileName';
import { Container } from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/details/styles/ToolbarContent.style';
import DetailsTemplateParams from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/details/DetailsTemplateParams';
import DetailsTemplateSection from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/details/DetailsTemplateSection';

const ToolbarContent: React.FC = () => {
    const { searchConfigurations } = useSearchConfigurations();

    const implementationTypeValues = (() => {
        try {
            return JSON.parse(
                searchConfigurations?.[SearchConfigurationName.IMPLEMENTATION_TYPE]?.value || '[]'
            );
        } catch {
            return [];
        }
    })();

    return (
        <Container>
            <DetailsProfileName />
            {
                implementationTypeValues.length > 0 &&
                (
                    implementationTypeValues.length > 1 ||
                    !implementationTypeValues.includes(ImplementationType.API)
                ) && (
                    <DetailsTemplateSection />
                )
            }
            <DetailsTemplateParams />
        </Container>
    );
};

export default ToolbarContent;
