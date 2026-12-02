import { useState } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import SearchConfigurationType from '@/enums/search-configuration-type';
import SearchConfigurationName from '@/enums/search-configuration-name';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { useAppDispatch, useFeeds, useSearchConfigurations, useTranslation } from '@/store';
import { dynamicSortingOrder } from '@/components/ui/pages/display-settings/filtering/constants';
import { createOrUpdateMultipleSearchConfigurationsAction, getSearchConfigurationsAction } from '@/store/search-configurations/action';
import { Container, DynamicSortOrderLabel } from '@/components/ui/pages/display-settings/filtering/styles/DynamicSortOrderSelect.style';

const DynamicSortOrderSelect = () => {
    /*
        Dynamic sort order selector that affects the facet order in search preview based on data.
        In the filtering form, smart facets are always displayed in alphabetical order.
    */
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const firstFeed = useFeeds().firstFeed;
    const { searchConfigurations } = useSearchConfigurations();

    const [isSaving, setIsSaving] = useState(false);

    const dynamicSortOrder = searchConfigurations?.[SearchConfigurationName.DYNAMIC_FACET_ORDER];

    const handleChangeDynamicSorting = async (value: string) => {
        try {
            setIsSaving(true);
            await appDispatch(createOrUpdateMultipleSearchConfigurationsAction([
                {
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed?.id ?? 0,
                    name: SearchConfigurationName.DYNAMIC_FACET_ORDER,
                    value
                }
            ]));
        } catch (error) {
            await appDispatch(getSearchConfigurationsAction());
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <Container>
            <DynamicSortOrderLabel>
                {translations.filtering!.dynamicSortingOrderFieldLabel}
            </DynamicSortOrderLabel>
            <Box sx={{ position: 'relative', width: '202px' }}>
                <StandardSelect
                    sx={{ width: 202 }}
                    size='small'
                    displayEmpty
                    className='display_empty'
                    variant="outlined"
                    disabled={isSaving}
                    value={dynamicSortOrder?.value ?? Object.keys(dynamicSortingOrder)[0]}
                    onChange={(event: any) => {
                        handleChangeDynamicSorting(event.target.value);
                    }}
                    isLoading={isSaving}
                    data-automationtestid='dynamicsortorder-dropdown'
                >
                    <MenuItem disabled value="" className='empty-placeholder'>
                        {translations.filtering!.createFormSelectFieldLabel}
                    </MenuItem>
                    {Object.keys(dynamicSortingOrder).map(
                        (key: string) => (
                            <MenuItem
                                key={key}
                                value={key}
                            >
                                {dynamicSortingOrder[key]}
                            </MenuItem>
                        ),
                    )}
                </StandardSelect>
            </Box>
        </Container>
    );
};

export default DynamicSortOrderSelect;
