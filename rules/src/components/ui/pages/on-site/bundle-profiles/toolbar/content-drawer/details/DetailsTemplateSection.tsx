import React, { useMemo } from 'react';
import { ErrorMessage, useFormikContext } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import SearchConfigurationName from '@/enums/search-configuration-name';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import { SiteRecommendationTemplate } from '@/models/SiteRecommendationTemplate';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { FormData } from '@/components/ui/pages/on-site/bundle-profiles/RecommendationForm';
import { RootState, useAppSelector, useSearchConfigurations, useTranslation } from '@/store';
import { FieldsRow, FormControl, SubHeader } from '@/components/ui/pages/on-site/bundle-profiles/toolbar/content-drawer/details/styles/DetailsTemplateSection.style';

const DetailsTemplateSection: React.FC = () => {
    const { translations } = useTranslation();
    const { values, errors, touched, setFieldValue } = useFormikContext<FormData>();
    const { recommendationTemplates } = useAppSelector((state: RootState) => state.bundleRecommendationProfilesState);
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

    const memoisedTemplates = useMemo(() => {
        const globalSiteRecommendationTemplates = recommendationTemplates.filter((template) => {
            const normalizedImplTypes = implementationTypeValues.map((template: string) => template.trim().toLowerCase());
            const templateIntegrationType = template.integrationType.trim().toLowerCase();
            const isIntegrationTypeCompatible = normalizedImplTypes.includes(templateIntegrationType);
            const isGlobalAndBundle = template.isGlobal && template.snapComponentType === 'bundle';
            return isIntegrationTypeCompatible && isGlobalAndBundle;
        });

        const websiteSiteRecommendationTemplates = recommendationTemplates.filter((template) => {
            const normalizedImplTypes = implementationTypeValues.map((template: string) => template.trim().toLowerCase());
            const templateIntegrationType = template.integrationType.trim().toLowerCase();
            const isIntegrationTypeCompatible = normalizedImplTypes.includes(templateIntegrationType);
            const isNotGlobalAndBundle = !template.isGlobal && template.snapComponentType === 'bundle';
            return isIntegrationTypeCompatible && isNotGlobalAndBundle;
        });

        if (globalSiteRecommendationTemplates.length === 0 && websiteSiteRecommendationTemplates.length === 0) {
            return [
                <MenuItem key="no-templates" disabled>
                    {translations.bundleProfiles!.formTemplateNoTemplatesLabel}
                </MenuItem>
            ];
        }

        return [
            [
                ...(globalSiteRecommendationTemplates && globalSiteRecommendationTemplates?.length > 0
                    ? [
                        <MenuItem key="global-title" disabled>
                            {translations.bundleProfiles!.formTemplateGlobalTemplateGroupLabel}
                        </MenuItem>,
                        // Then map the templates
                        ...globalSiteRecommendationTemplates
                            .sort((a, b) =>
                                a.displayLabel.localeCompare(b.displayLabel, undefined, { sensitivity: 'base' })
                            )
                            .map((template: SiteRecommendationTemplate) => (
                                <MenuItem key={template.activeVersionId} value={template.activeVersionId}>
                                    {template.displayLabel}
                                </MenuItem>
                            )),
                    ]
                    : []),
            ]
            , ...(websiteSiteRecommendationTemplates && websiteSiteRecommendationTemplates?.length > 0
                ? (
                    [
                        <SubHeader key="sitespecific">
                            <span>{translations.bundleProfiles!.formTemplateAthosCommerceTemplateGroupLabel}</span>
                        </SubHeader>,
                        ...websiteSiteRecommendationTemplates
                            .sort((a, b) => a.displayLabel.localeCompare(b.displayLabel, undefined, { sensitivity: 'base' }))
                            .map(
                                (template: SiteRecommendationTemplate, _, arr) => {
                                    // Check if there is more than one template with the same displayLabel.
                                    // If yes, show the branch name (to distinguish between templates from different branches).
                                    const showBranch =
                                        arr.filter((t) => t.displayLabel === template.displayLabel).length > 1;
                                    return (
                                        <MenuItem
                                            key={template.activeVersionId}
                                            value={template.activeVersionId}
                                        >
                                            {template.displayLabel} {showBranch && template?.snapBranch && `(${template.snapBranch})`}
                                        </MenuItem>

                                    );
                                },
                            )
                    ]
                )
                : []
            )];
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [recommendationTemplates, translations]);


    return (
        <FieldsRow>
            <FormControl>
                <label htmlFor='bundleVersionId'>
                    {translations.bundleProfiles!.formTemplateElementLabel}
                    <Tooltip
                        placement='right'
                        title={translations.bundleProfiles!.formTemplateElementLabelTooltip}
                    >
                        <Icons.InfoOutlined sx={{ fontSize: '16px' }} />
                    </Tooltip>
                </label>
                <StandardSelect
                    fullWidth
                    displayEmpty
                    size='small'
                    variant='outlined'
                    name='bundleVersionId'
                    className='display_empty'
                    value={values.bundleVersionId ?? ''}
                    error={!!(errors.bundleVersionId && touched.bundleVersionId) || false}
                    onChange={async (event: any) => {
                        await setFieldValue('params', {});
                        await setFieldValue('bundleVersionId', Number(event.target.value));
                    }}
                    renderValue={(selected) => {
                        if (!selected && selected !== 0) {
                            return translations.bundleProfiles!.formTemplateSelectPlaceholder;
                        }
                        return recommendationTemplates.find(template => template.activeVersionId === Number(selected))?.displayLabel ?? String(selected);
                    }}
                    helperText={<ErrorMessage name='bundleVersionId' />}
                    data-automationtestid='form-profile-templates-dropdown'
                >
                    {memoisedTemplates}
                </StandardSelect>
            </FormControl>
        </FieldsRow>
    );
};

export default DetailsTemplateSection;
