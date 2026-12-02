import { useState } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import SearchConfigurationType from '@/enums/search-configuration-type';
import SearchConfigurationName from '@/enums/search-configuration-name';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { useAppDispatch, useFeeds, useSearchConfigurations, useTranslation } from '@/store';
import { facetLimitOptions } from '@/components/ui/pages/display-settings/filtering/constants';
import { ContainerBox } from '@/components/ui/pages/display-settings/filtering/styles/DefaultMaxValueSelect.style';
import { createOrUpdateMultipleSearchConfigurationsAction, getSearchConfigurationsAction } from '@/store/search-configurations/action';

const DefaultMaxValueSelect = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const firstFeed = useFeeds().firstFeed;
    const [isSaving, setIsSaving] = useState(false);
    const { searchConfigurations } = useSearchConfigurations();
    const defaultMaxValueConfig = searchConfigurations?.[SearchConfigurationName.FACET_LIMIT]?.value ?? '-1';

    const handleChangeDefaultMaxValues = async (maxValue: string) => {
        try {
            setIsSaving(true);
            await appDispatch(createOrUpdateMultipleSearchConfigurationsAction([
                {
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed?.id ?? 0,
                    name: SearchConfigurationName.FACET_LIMIT,
                    value: maxValue
                }
            ]));
        } catch (error) {
            await appDispatch(getSearchConfigurationsAction());
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <ContainerBox>
            <label>
                {translations.filtering!.dropDownMaxValuesLabel}
            </label>
            <Box sx={{ position: 'relative', width: 202 }}>
                <StandardSelect
                    sx={{ width: 202 }}
                    size='small'
                    displayEmpty
                    className='display_empty'
                    variant="outlined"
                    disabled={isSaving}
                    value={defaultMaxValueConfig}
                    onChange={(event: any) => {
                        handleChangeDefaultMaxValues(event.target.value);
                    }}
                    isLoading={isSaving}
                    data-automationtestid='defaultmaxvalue-dropdown'
                >
                    <MenuItem disabled value="" className='empty-placeholder'>
                        {translations.filtering!.createFormSelectFieldLabel}
                    </MenuItem>
                    {Object.keys(facetLimitOptions)
                        .map((key: string) => {
                            return (
                                <MenuItem key={key} value={key}>
                                    {facetLimitOptions[key]}
                                </MenuItem>
                            );
                        })}
                </StandardSelect>
            </Box>
        </ContainerBox>
    );
};

export default DefaultMaxValueSelect;
