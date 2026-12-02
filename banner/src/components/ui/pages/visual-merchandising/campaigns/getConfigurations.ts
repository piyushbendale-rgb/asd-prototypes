import { Field } from '@/models/Field';
import { Campaign } from '@/models/Campaign';
import { Translations } from '@/store/translations/translation-types';

export const getConfigurations = (
    campaign: Campaign,
    fieldNames: Field[],
    translations: Partial<Translations>,
) => {
    const { personalized, boosts, contents, addedProducts, facetOrder, triggers, slots } = campaign;

    const campaignConfig = {
        personalized: personalized
            ? translations.campaign!.tooltipConfigurationsPersonalizationEnabled
            : translations.campaign!.tooltipConfigurationsPersonalizationDisabled,
        boosts: '',
        contents: '',
        pinned: '',
        filters: '',
        slots: '',
        personalizedEnabled: personalized,
        boostsEnabled: false,
        contentsEnabled: false,
        pinnedEnabled: false,
        filtersEnabled: false,
        slotsEnabled: false,
    };

    // Boosts
    if (boosts.length > 0) {
        const boostNames: string[] = boosts.map((boost: { field: string }) => {
            const matchedField = fieldNames.find(
                (field: { key: string }) => field.key === boost.field
            );
            return matchedField ? matchedField.displayName : boost.field;
        });

        campaignConfig.boostsEnabled = true;

        if (boostNames.length > 2) {
            campaignConfig.boosts = translations.campaign!.tooltipConfigurationsBoostRulesAndMore
                .replace('__boosts_length__', boosts.length.toString())
                .replace('__boosts_name__', boostNames.slice(0, 2).join(', '))
                .replace('__x_more_boosts__', (boostNames.length - 2).toString());
        } else {
            campaignConfig.boosts = translations.campaign!.tooltipConfigurationsBoostRules
                .replace('__boosts_length__', boosts.length.toString())
                .replace('__boosts_name__', boostNames.join(', '));
        }
    } else {
        campaignConfig.boosts = translations.campaign!.tooltipConfigurationsNoBoostRules;
    }

    // Banner
    if (contents && contents.length > 0) {
        const placementCounts: Record<string, number> = {};

        contents.forEach(({ placement }: { placement: string }) => {
            placementCounts[translations.campaign!['banner-' + placement]] =
                (placementCounts[translations.campaign!['banner-' + placement]] || 0) + 1;
        });

        campaignConfig.contentsEnabled = true;
        const placements = Object.keys(placementCounts);

        if (placements.length > 2) {
            campaignConfig.contents = translations.campaign!.tooltipConfigurationsBannerAndMore
                .replace('__banners_length__', contents.length.toString())
                .replace('__banner_placement__', placements.slice(0, 2).join(', '))
                .replace('__x_more_banners__', (placements.length - 2).toString());
        } else {
            campaignConfig.contents = translations.campaign!.tooltipConfigurationsBanner
                .replace('__banners_length__', contents.length.toString())
                .replace('__banner_placement__', placements.join(', '));
        }
    } else {
        campaignConfig.contents = translations.campaign!.tooltipConfigurationsNoBanner;
    }

    // Pinned Products
    if (addedProducts.length > 0) {
        campaignConfig.pinnedEnabled = true;
        campaignConfig.pinned = translations.campaign!.tooltipConfigurationsPinned;
    } else {
        campaignConfig.pinned = translations.campaign!.tooltipConfigurationsNoPinned;
    }

    // Filters
    if (facetOrder && facetOrder.length > 0
        && triggers?.some(
            (trigger: { data: { filters: Campaign['triggers'][0]['data']['filters']; }; }) =>
                trigger.data.filters.length > 0
        )
    ) {

        const facetNames: string[] = facetOrder.map((facet: any) => {
            const matchedField = fieldNames.find(
                (field: { name: string }) => field.name === facet
            );
            return matchedField ? matchedField.displayName : facet;
        });

        campaignConfig.filtersEnabled = true;

        if (facetNames.length > 2) {
            const displayedFacets = facetNames.slice(0, 2).join(', ');
            const remainingCount = facetNames.length - 2;

            campaignConfig.filters = translations.campaign!.tooltipConfigurationsFilterAndMore
                .replace('__filters_length__', facetOrder.length.toString())
                .replace('__fields__', displayedFacets)
                .replace('__x_more_fields__', remainingCount.toString());
        } else {
            campaignConfig.filters = translations.campaign!.tooltipConfigurationsFilter
                .replace('__filters_length__', facetOrder.length.toString())
                .replace('__fields__', facetNames.join(', '));
        }
    } else {
        campaignConfig.filters = translations.campaign!.tooltipConfigurationsNoFilter;
    }

    // Slots
    if (slots && slots.length > 0) {
        campaignConfig.slots = translations.campaign!.tooltipConfigurationSlots.replace('__length__', slots.length.toString());
        campaignConfig.slotsEnabled = true;
    } else {
        campaignConfig.slots = translations.campaign!.tooltipConfigurationNoSlots;
    }

    return campaignConfig;
};
