import React from 'react';
import FilteringType from '@/enums/filetring-type';
import Icons from '@/components/ui/common/elements/Icons';
import { setFormAction } from '@/store/fields/filtering-action';
import { useAppDispatch, useFields, useTranslation } from '@/store';
import Button from '@/components/ui/common/elements/input/Button/Index';
import EmptyList from '@/components/ui/pages/display-settings/filtering/EmptyList';
import FilteringList from '@/components/ui/pages/display-settings/filtering/FilteringList';
import DynamicSortOrderSelect from '@/components/ui/pages/display-settings/filtering/DynamicSortOrderSelect';
import { FilterContentContainer } from '@/components/ui/pages/display-settings/filtering/styles/FilteringContent.style';

const FilteringContent: React.FC<
    {
        type: FilteringType;
    }
> = (
    {
        type
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { pinnedFilters, smartSortedFilters } = useFields();

        const openCreateForm = () => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));

        return (
            <>
                <FilterContentContainer isSmartSort={type === FilteringType.SMART_SORT}>
                    {type === FilteringType.SMART_SORT && <DynamicSortOrderSelect />}
                    <Button
                        startIcon={<Icons.Add />}
                        variant="contained"
                        onClick={openCreateForm}
                        data-automationtestid='addbutton'
                    >
                        {translations.filtering!.addNewFilterButtonLabel}
                    </Button>
                </FilterContentContainer>
                {type === FilteringType.PINNED ? (
                    pinnedFilters.length > 0 ? (
                        <FilteringList type={type} />
                    ) : (
                        <EmptyList />
                    )
                ) : (
                    smartSortedFilters.length > 0 ? (
                        <FilteringList type={type} />
                    ) : (
                        <EmptyList />
                    )
                )
                }
            </>
        );
    };

export default FilteringContent;
