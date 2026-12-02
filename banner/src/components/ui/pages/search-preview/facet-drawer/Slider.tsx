import React from 'react';
import { sprintf } from 'sprintf-js';
import { useRouter } from 'next/router';
import { updateUrlParams } from '@/utils/url';
import { Facet } from '@/models/PreviewProducts';
import { Slider as MuiSlider } from '@mui/material';
import { useAppDispatch, useAppSelector, RootState } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { setFacetDisplayStateAction, setSelectedFacetsAction } from '@/store/search-preview/action';
import { FilterContainer } from '@/components/ui/pages/search-preview/facet-drawer/styles/List.style';
import { ListHeader, ListContent } from '@/components/ui/pages/search-preview/facet-drawer/styles/Slider.style';

const PLACEHOLDER_REGEX = /%%|%[-+0 #]*(?:\d+|\*)?(?:\.\d+)?[bcdiouxXeEfgGaAjs]/g;
const RANGE_SEPARATORS = [' - ', ' to ', ' / ', '–', '-'];

//Splits a slider format string such as "Min $%01.2f - Max $%01.2f" into one sprintf format per bound,
//so a custom prefix/suffix/separator configured in the Filtering form renders on both thumb labels.
const splitRangeFormat = (format: string): [string, string] | null => {
    const placeholders = [];
    let match: RegExpExecArray | null;
    PLACEHOLDER_REGEX.lastIndex = 0;
    while ((match = PLACEHOLDER_REGEX.exec(format)) !== null) {
        if (match[0] !== '%%') placeholders.push(match);
    }

    if (placeholders.length === 1) return [format, format];
    if (placeholders.length !== 2) return null;

    const [first, second] = placeholders;
    const middle = format.slice(first.index + first[0].length, second.index);
    const lowerMiddle = middle.toLowerCase();
    const separator = RANGE_SEPARATORS.find(token => lowerMiddle.includes(token));
    if (separator === undefined) return null;

    const separatorIndex = lowerMiddle.indexOf(separator);
    const lowFormat = format.slice(0, first.index) + first[0] + middle.slice(0, separatorIndex);
    const highFormat = middle.slice(separatorIndex + separator.length) + second[0] + format.slice(second.index + second[0].length);

    return [lowFormat, highFormat];
};

const Slider: React.FC<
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
        const { selectedFacets, facetDisplayState } = useAppSelector((state: RootState) => state.searchPreviewState);
        const isCollapsed = facetDisplayState[facet.field]?.isCollapsed ?? facet?.collapse === 1;
        const [value, setValue] = React.useState<number[]>(facet.range);

        const handleChange = (_: React.SyntheticEvent | Event, newValue: number | number[]) => {
            const [low, high] = newValue as number[];
            setValue([low, high]);
        };
        const handleChangeCommitted = (_: React.SyntheticEvent | Event, newValue: number | number[]) => {
            const [low, high] = newValue as number[];
            appDispatch(setSelectedFacetsAction({
                ...selectedFacets,
                [facet.field]: [{ type: 'multi', value: JSON.stringify([`${low}`, `${high}`]) }]
            }));

            router.push({
                pathname: router.pathname,
                query: updateUrlParams(
                    {
                        [`filter.${facet.field}.low`]: `${low}`,
                        [`filter.${facet.field}.high`]: `${high}`
                    },
                    [
                        { param: `filter.${facet.field}.low` },
                        { param: `filter.${facet.field}.high` },
                        { param: 'page' }
                    ])
            }, undefined, { shallow: true });
        };

        const handleValueLabelFormat = (labelValue: number, index: number) => {
            if (!facet.format) return labelValue;

            const labelFormats = splitRangeFormat(facet.format);
            if (!labelFormats) return labelValue;

            try {
                return sprintf(labelFormats[index], labelValue);
            } catch {
                return labelValue;
            }
        };

        return (
            <FilterContainer>
                <ListHeader
                    onClick={() => appDispatch(setFacetDisplayStateAction(
                        facet.field,
                        {
                            isCollapsed: !isCollapsed,
                            isExpanded: false
                        }
                    ))}
                >
                    <Typography>{facet.label}</Typography>
                    <IconButton
                        icon={isCollapsed ? 'ExpandMore' : 'ExpandLess'}
                    >
                    </IconButton>
                </ListHeader>

                {!isCollapsed &&
                    <ListContent>
                        <MuiSlider
                            size="small"
                            value={value}
                            marks={true}
                            sx={{ mt: '20px', mx: 2 }}
                            step={facet.step}
                            min={facet.range[0]}
                            onChange={handleChange}
                            onChangeCommitted={handleChangeCommitted}
                            valueLabelDisplay="on"
                            valueLabelFormat={handleValueLabelFormat}
                            max={facet.range[1] + (facet.range[0] === facet.range[1] ? 1 : 0)}
                        />
                    </ListContent>}
            </FilterContainer>
        );
    };

export default Slider;
