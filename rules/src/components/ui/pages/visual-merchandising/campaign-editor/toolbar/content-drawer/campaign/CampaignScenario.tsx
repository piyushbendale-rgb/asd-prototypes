import React from 'react';
import { Campaign } from '@/models/Campaign';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import { setActiveSectionAction } from '@/store/campaign-editor/action';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import { ScenarioTitle } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/styles/CampaignScenario.style';
import { Context, Section, SectionTitle, SectionContainer } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/styles/ToolbarContent.style';

const CampaignScenario: React.FC<{}> = () => {
    const { allowedFeatures, parentCampaignEditorState, activeSearchContext, campaignConflicts } = useAppSelector((state: RootState) => state.campaignEditorState);
    const { fieldMapByKeyId, fieldMapByKeyName } = useFields();
    const { triggers, triggerType } = parentCampaignEditorState;
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();

    const getConflictErrors = (contextTypes: (keyof Campaign['triggers'][0]['data'])[]): boolean => {
        return campaignConflicts.conflictErrors?.some(error =>
            contextTypes.some(type =>
                Array.isArray(error.triggerValue[type]) && error.triggerValue[type].length > 0
            )
        ) ?? false;
    };

    const processTriggers = (
        triggers: Campaign['triggers'],
        triggerType: string
    ) => {
        // Always use trigger data, ignore context
        const activeTrigger = triggers?.[activeSearchContext];
        const globalData = triggers?.[0]?.data ?? {};

        const tags = globalData?.tags ?? [];
        const locations = globalData?.locations ?? [];

        const data = activeTrigger?.data ?? {};
        const queries = data?.queries ?? [];
        const filters = data?.filters ?? [];

        // Tags are part of global context and are stable across pages
        const extractTags = (tags: { tag: string }[]): string | null => {
            if (!tags.length) return null;

            return tags
                .map(({ tag }) =>
                    (triggerType !== CampaignTriggerType.LANDING
                        && triggerType !== CampaignTriggerType.TAG)
                        ? tag?.split('/')[1]
                        : tag
                )
                .join(' AND ');
        };

        // Locations are part of global context and are stable across pages
        const extractLocations = (locations: any[]): { result: string | null; tooltipLocations: string | null } | null => {

            const MAX_DISPLAY = 2;

            const formattedLocations = locations?.map((location: { subdivision: any; }) => {
                const { subdivision } = location;
                return subdivision;
            });

            // Take only first MAX_DISPLAY locations to show and OR
            const displayedLocations = formattedLocations?.slice(0, MAX_DISPLAY).join(translations.campaignEditor!.contextLocationSectionLocationOR);
            const tooltipLocations = formattedLocations?.join(translations.campaignEditor!.contextLocationSectionLocationOR);

            // Calculate how many locations are left beyond the max display count
            const remainingCount = locations?.length - MAX_DISPLAY;

            // Build the final display string
            const result = remainingCount > 0
                ? translations.campaignEditor!.contextLocationSectionLocationAndCount
                    .replace('__locationNames__', displayedLocations)
                    .replace('__locationCount__', remainingCount?.toString())
                : displayedLocations;

            return {
                result,
                tooltipLocations
            };
        };

        // There will be only one search query active per page
        const extractQuery = (query?: { value: string; type: string }): string | null => {
            if (!query) return null;

            return query.type === 'exact'
                ? translations.campaign!.tooltipContextQuerySearchFor.replace('__query__', query.value)
                : translations.campaign!.tooltipContextQuerySearch.replace('__query__', query.value);
        };

        // There can be multiple filters active per page
        const extractFilters = (
            filters: { field: string; value: string }[],
        ): string[] | null => {
            if (!filters.length) return null;

            return filters.map(({ field, value }) => {
                const match = fieldMapByKeyId[fieldMapByKeyName[field]];
                const displayLabel =
                    match?.displayName && match?.displayName !== field
                        ? `${match?.displayName} (${field})`
                        : field;

                return `${displayLabel}: ${value}`;
            });
        };

        const buildPageData = (
            query: string | null,
            filters: string[] | null
        ): string[] | null => {
            if (query && filters) return [query, ' AND ', ...filters];
            if (query) return [query];
            if (filters) return [...filters];
            return null;
        };


        const processedTags = extractTags(tags);
        const processedLocations = extractLocations(locations);
        const queryText = extractQuery(queries?.[0]);
        const filtersText = extractFilters(filters);
        const pageData = buildPageData(queryText, filtersText);

        return { processedTags, processedLocations, pageData };
    };

    const { processedTags, pageData, processedLocations } = processTriggers(triggers, triggerType);

    return (
        <div>
            {
                allowedFeatures['context']
                &&
                <Section>
                    <Box sx={{ width: '100%' }}>
                        <SectionContainer>
                            <SectionTitle>{translations.campaignEditor!.campaignContextLabel}</SectionTitle>
                            <Icons.EditOutlined
                                onClick={() => appDispatch(setActiveSectionAction(CampaignEditorSettingsTypes.CONTEXT))}
                            />
                        </SectionContainer>
                        <Context>
                            {
                                pageData
                                && <Box>
                                    <Typography>{translations.campaignEditor!.campaignPageTitle}</Typography>
                                    <Tooltip title={pageData}>
                                        <ScenarioTitle isConflict={getConflictErrors(['queries', 'filters'])}>{pageData}</ScenarioTitle>
                                    </Tooltip>
                                </Box>
                            }
                            {
                                processedTags
                                &&
                                <Box>
                                    <Typography>{translations.campaignEditor!.campaignSegmentTitle}</Typography>
                                    <ScenarioTitle isConflict={getConflictErrors(['tags'])}>{processedTags}</ScenarioTitle>
                                </Box>
                            }
                            {
                                processedLocations?.result
                                && <Box>
                                    <Typography>{translations.campaignEditor!.campaignLocationTitle}</Typography>
                                    <Tooltip title={processedLocations?.tooltipLocations}>
                                        <ScenarioTitle isConflict={getConflictErrors(['locations'])}>{processedLocations?.result}</ScenarioTitle>
                                    </Tooltip>
                                </Box>
                            }
                        </Context>
                    </Box>
                </Section>
            }
        </div>
    );
};

export default CampaignScenario;
