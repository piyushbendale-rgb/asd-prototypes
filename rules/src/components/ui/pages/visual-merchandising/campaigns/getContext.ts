import { Field } from '@/models/Field';
import { Campaign } from '@/models/Campaign';
import { Translations } from '@/store/translations/translation-types';

export const getContext = (
    triggers: Campaign['triggers'],
    asSegment: boolean,
    fields: number[],
    fieldMapByKeyId: { [fieldId: string]: Field },
    triggerType: Campaign['triggerType'],
    translations: Partial<Translations>
) => {
    const allDescriptions: string[] = [];

    triggers.forEach(trigger => {
        const { data } = trigger;
        const { filters = [], queries = [], tags = [], locations = [] } = data;

        const triggerDescriptions: string[] = [];

        // Handle tags
        if (tags.length > 0) {
            tags.forEach(({ tag }: { tag: string }) => {
                if (asSegment) {
                    const segmentedTag = tag.split('/')[1];
                    triggerDescriptions.push(
                        `${translations.campaign!.tooltipContextTagSegment
                            .replace('__tag__', segmentedTag)}`
                    );
                } else {
                    triggerDescriptions.push(
                        `${translations.campaign!.tooltipContextTag
                            .replace('__tag__', tag)}`
                    );
                }
            });
        }

        // Handle queries
        if (queries.length > 0) {
            const queryStrings = queries.map(({ value, type }: { value: string; type: string }) => {
                if (type === 'exact') {
                    return `${translations.campaign!.tooltipContextQuerySearchFor.replace('__query__', value)}`;
                }
                return `${translations.campaign!.tooltipContextQuerySearch.replace('__query__', value)}`;
            });
            triggerDescriptions.push(...queryStrings);
        }

        // Handle filters
        if (filters.length > 0) {
            const formattedFilters = filters.map((filter: { field: any; value: any; }) => {
                let displayLabel = filter.field;
                if (fieldMapByKeyId) {
                    const matchedField = fieldMapByKeyId[fields.find((fieldId) => fieldMapByKeyId[fieldId].key === filter.field) ?? 0];
                    if (matchedField && matchedField.displayName && matchedField.displayName !== filter.field) {
                        displayLabel = `${matchedField.displayName} (${filter.field})`;
                    }
                }
                return `${displayLabel}: ${filter.value}`;
            });
            triggerDescriptions.push(...formattedFilters);
        }

        // Handle locations
        if (triggerType === 'location' && locations.length > 0) {
            const locationNames = locations.map((location: { subdivision: any; }) => location.subdivision);
            triggerDescriptions.push(
                `${translations.campaign!.tooltipContextLocationsLabel
                    .replace('__locations__', locationNames.length > 1 ?
                        locationNames.join(' ' + translations.campaign!.tooltipANDJoin + ' ')
                        : locationNames[0])}`
            );
        }

        // Join queries and filters with " AND " and then add to the main descriptions with " OR "
        const triggerText = triggerDescriptions.join(' ' + translations.campaign!.tooltipANDJoin + ' ');
        if (triggerText) {
            allDescriptions.push(triggerText);
        }
    });

    // Join all triggers with " OR "
    return allDescriptions.join(' ' + translations.campaign!.tooltipORJoinLabel + ' ');
};
