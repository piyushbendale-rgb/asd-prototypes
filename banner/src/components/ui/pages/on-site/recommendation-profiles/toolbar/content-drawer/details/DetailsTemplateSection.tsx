import React, { useMemo } from 'react';
import { ErrorMessage, useFormikContext } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import TextField from '@/components/ui/common/elements/input/TextField';
import SearchConfigurationName from '@/enums/search-configuration-name';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import { SiteRecommendationTemplate } from '@/models/SiteRecommendationTemplate';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { RootState, useAppSelector, useSearchConfigurations, useTranslation } from '@/store';
import { FormData } from '@/components/ui/pages/on-site/recommendation-profiles/RecommendationForm';
import { FieldsRow, FormControl, NarrowFormControl, SubHeader } from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/details/styles/DetailsTemplateSection.style';

const DetailsTemplateSection: React.FC = () => {
    const { translations } = useTranslation();
    const { values, errors, touched, setFieldTouched, setFieldValue } = useFormikContext<FormData>();
    const { recommendationTemplates } = useAppSelector((state: RootState) => state.siteRecommendationProfilesState);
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
        const globalSiteRecommendationTemplates = recommendationTemplates
            .filter((template) => {
                const isNotEmail = template.snapComponentType !== 'email';
                const isMatchingRecType = template.snapComponentType !== 'bundle';
                const normalizedImplTypes = implementationTypeValues.map((template: string) => template.trim().toLowerCase());
                const templateIntegrationType = template.integrationType.trim().toLowerCase();
                const isIntegrationTypeCompatible = normalizedImplTypes.includes(templateIntegrationType);
                return isNotEmail && isMatchingRecType && isIntegrationTypeCompatible && template.isGlobal;
            });

        const websiteSiteRecommendationTemplates = recommendationTemplates.filter((template) => {
            const isNotEmail = template.snapComponentType !== 'email';
            const isMatchingRecType = template.snapComponentType !== 'bundle';
            const normalizedImplTypes = implementationTypeValues.map((template: string) => template.trim().toLowerCase());
            const templateIntegrationType = template.integrationType.trim().toLowerCase();
            const isIntegrationTypeCompatible = normalizedImplTypes.includes(templateIntegrationType);
            return isNotEmail && isMatchingRecType && isIntegrationTypeCompatible && !template.isGlobal;
        });

        if (globalSiteRecommendationTemplates.length === 0 && websiteSiteRecommendationTemplates.length === 0) {
            return [
                <MenuItem key="no-templates" disabled>
                    {translations.recommendationProfiles!.formTemplateNoTemplatesLabel}
                </MenuItem>
            ];
        }

        return [
            ...(globalSiteRecommendationTemplates && globalSiteRecommendationTemplates.length > 0
                ? [
                    <MenuItem key="global-title" disabled>
                        {translations.recommendationProfiles!.formTemplateGlobalTemplateGroupLabel}
                    </MenuItem>,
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

            ...(websiteSiteRecommendationTemplates && websiteSiteRecommendationTemplates?.length > 0
                ? (
                    [
                        <SubHeader key="sitespecific">
                            <span>{translations.recommendationProfiles!.formTemplateAthosCommerceTemplateGroupLabel}</span>
                        </SubHeader>,
                        ...websiteSiteRecommendationTemplates
                            .sort((a, b) => a.displayLabel.localeCompare(b.displayLabel, undefined, { sensitivity: 'base' }))
                            .map(
                                (template: SiteRecommendationTemplate, _, arr) => {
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
                    {translations.recommendationProfiles!.formTemplateElementLabel}
                    <Tooltip
                        placement='right'
                        title={translations.recommendationProfiles!.formTemplateElementLabelTooltip}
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
                            return translations.recommendationProfiles!.formTemplateSelectPlaceholder;
                        }
                        return recommendationTemplates.find(template => template.activeVersionId === Number(selected))?.displayLabel ?? String(selected);
                    }}
                    helperText={<ErrorMessage name='bundleVersionId' />}
                    data-automationtestid='form-profile-templates-dropdown'
                >
                    {memoisedTemplates}
                </StandardSelect>
            </FormControl>
            <NarrowFormControl>
                <label htmlFor='threshold'>
                    {translations.recommendationProfiles!.formMinimumThresholdLabel}
                    <Tooltip
                        placement='right'
                        title={translations.recommendationProfiles!.formMinimumThresholdLabelTooltip}
                    >
                        <Icons.InfoOutlined sx={{ fontSize: '16px' }} />
                    </Tooltip>
                </label>
                <TextField
                    id='threshold'
                    name='threshold'
                    size='small'
                    value={values.threshold}
                    onChange={(event: any) => {
                        setFieldValue('threshold', event.target.value ? +event.target.value : '');
                    }}
                    onBlur={async (event: any) => {
                        if (+event.target.value < 1) {
                            await setFieldValue('threshold', 1);
                        } else if (+event.target.value > 10) {
                            await setFieldValue('threshold', 10);
                        } else {
                            await setFieldValue('threshold', Math.floor(+event.target.value));
                        }
                    }}
                    onKeyDown={() => setFieldTouched('threshold')}
                    fullWidth
                    variant='outlined'
                    error={!!(errors.threshold && touched.threshold) || false}
                    type='number'
                    helperText={<ErrorMessage name='threshold' />}
                    data-automationtestid='form-label-threshold'
                    inputProps={{ min: 1, max: 10 }}
                />
            </NarrowFormControl>
        </FieldsRow>
    );
};

export default DetailsTemplateSection;
