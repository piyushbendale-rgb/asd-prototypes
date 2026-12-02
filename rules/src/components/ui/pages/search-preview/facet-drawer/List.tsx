import React from 'react';
import { useRouter } from 'next/router';
import { updateUrlParams } from '@/utils/url';
import { Facet, FacetValue } from '@/models/PreviewProducts';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import { setFacetDisplayStateAction, setSelectedFacetsAction } from '@/store/search-preview/action';
import { ListHeader, ListContent, ShowMoreLink, FilterContainer } from '@/components/ui/pages/search-preview/facet-drawer/styles/List.style';

const List: React.FC<
    {
        facet: Facet;
    }
> = (
    {
        facet
    }
) => {
        const router = useRouter();
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { selectedFacets, facetDisplayState } = useAppSelector((state: RootState) => state.searchPreviewState);
        const isCollapsed = facetDisplayState[facet.field]?.isCollapsed ?? facet?.collapse === 1;
        const showMoreItems = facetDisplayState[facet.field]?.isExpanded ?? false;

        const checkboxClickHandler = (facetValue: FacetValue, checked: boolean) => {
            //hierarchy facet condition
            if (facetValue.value === '') {
                const { [facet.field]: _value, ...otherFacets } = selectedFacets;
                appDispatch(setSelectedFacetsAction(otherFacets));
                router.push({
                    pathname: router.pathname,
                    query: updateUrlParams({}, [{ param: `filter.${facet.field}` }, { param: 'page' }])
                }, undefined, { shallow: true });
                return;
            }

            const facetType = facetValue.value ? 'single' : 'multi';
            const selectedValue = facetValue.value ? [`${facetValue.value}`] : [`${facetValue.low}`, `${facetValue.high}`];

            if (checked) {
                appDispatch(setSelectedFacetsAction({
                    ...selectedFacets,
                    [facet.field]:
                        (facet.multiple === 'single' ? [] : selectedFacets[facet.field] ?? [])
                            .concat({ type: facetType, value: JSON.stringify(selectedValue) })
                }));
                router.push({
                    pathname: router.pathname,
                    query: updateUrlParams({
                        ...(facetType === 'multi' ? {
                            [`filter.${facet.field}.low`]: `${selectedValue[0]}`,
                            [`filter.${facet.field}.high`]: `${selectedValue[1]}`
                        } : {
                            [`filter.${facet.field}`]: `${selectedValue[0]}`,
                        })
                    },
                        [
                            //if facet.multiple is single then remove all facets with same keys from url
                            ...(facet.multiple === 'single' ?
                                [
                                    { param: `filter.${facet.field}` },
                                    { param: `filter.${facet.field}.low` },
                                    { param: `filter.${facet.field}.high` }
                                ] : []),
                            { param: 'page' }
                        ])
                }, undefined, { shallow: true });
            }
            else {
                appDispatch(setSelectedFacetsAction({
                    ...selectedFacets,
                    [facet.field]: selectedFacets[facet.field].filter(value => value.value !== JSON.stringify(selectedValue))
                }));
                router.push({
                    pathname: router.pathname,
                    query: updateUrlParams({}, [
                        ...(facetType === 'multi' ?
                            [
                                { param: `filter.${facet.field}.low`, value: `${selectedValue[0]}` },
                                { param: `filter.${facet.field}.high`, value: `${selectedValue[1]}` },
                                { param: 'page' }
                            ] :
                            [
                                { param: `filter.${facet.field}`, value: `${selectedValue[0]}` },
                                { param: 'page' }
                            ])])
                }, undefined, { shallow: true });
            }
        };

        return (
            <FilterContainer>
                <ListHeader
                    onClick={() => appDispatch(setFacetDisplayStateAction(
                        facet.field,
                        {
                            isCollapsed: !isCollapsed,
                            isExpanded: showMoreItems
                        }
                    ))}
                >
                    <Typography>{facet.label}</Typography>
                    <IconButton
                        icon={isCollapsed ? 'ExpandMore' : 'ExpandLess'}
                    />
                </ListHeader>

                {!isCollapsed && React.Children.toArray(facet.values.slice(0, showMoreItems ? facet.values.length : 5).map(value => {
                    const facetValue = JSON.stringify(value.value ? [`${value.value}`] : [`${value.low}`, `${value.high}`]);
                    return (
                        <ListContent
                            onClick={() => checkboxClickHandler(value, !selectedFacets[facet.field]?.some(selection => selection.value === facetValue))}
                        >
                            <Checkbox
                                sx={{ marginLeft: (value.level ?? 0) * 2 }}
                                onClick={(event) => event.stopPropagation()}
                                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                                    event.stopPropagation();
                                    checkboxClickHandler(value, event.target.checked);
                                }}
                                checked={!!selectedFacets[facet.field]?.some(selection => selection.value === facetValue)}
                            />
                            <Typography>{`${value.label} ${value.count ? `(${value.count})` : ''}`}</Typography>
                        </ListContent>
                    );
                }))}
                {facet.values.length > 5 && !isCollapsed &&
                    <ShowMoreLink
                        href="#"
                        onClick={
                            (e) => {
                                e.preventDefault();
                                appDispatch(setFacetDisplayStateAction(
                                    facet.field,
                                    {
                                        isCollapsed: isCollapsed,
                                        isExpanded: !showMoreItems
                                    }));
                            }}>
                        {showMoreItems
                            ? translations.searchPreview!.showLessLabel
                            : translations.searchPreview!.showMoreLabel}
                    </ShowMoreLink>
                }
            </FilterContainer>
        );
    };

export default List;
