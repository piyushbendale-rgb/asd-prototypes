import debounce from 'lodash/debounce';
import { FacetValue } from '@/models/SearchProducts';
import { useEffect, useReducer, useRef } from 'react';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import NoData from '@/components/ui/common/no-data-box/Index';
import Chip from '@/components/ui/common/elements/data-display/Chip';
import ActionButton from '@/components/ui/common/action-button/Index';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import useKeyboardShortcutHandler from '@/hooks/useKeyboardShortcutHandler';
import ProductSearchBox from '@/components/ui/common/product-search-bar/Index';
import { getFindProductsAction } from '@/store/email-recommendation-products/action';
import RoundedPagination from '@/components/ui/common/elements/navigation/Pagination/RoundedPagination';
import ProductList from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/pins/ProductList';
import ProductFilterBox from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/pins/ProductFilters';
import { FiltersAppliedChips, FilterContainer, FiltersAppliedBox, Container, PaginationContainer } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/pins/styles/ToolbarContent.style';

type FilterSummary = { field: string, value: string, low?: string, high?: string, label?: string };
type State = {
    q: string;
    page: number;
    filters: { [field: string]: FacetValue[] };
    filterSummary: FilterSummary[];
};

const initialState: State = {
    q: '',
    page: 1,
    filters: {},
    filterSummary: []
};

function reducer(_: State, action: { payload: State }): State {
    return action.payload;
};

type Action =
    | { type: 'SET_SEARCH_VALUE'; payload: string }
    | { type: 'SET_FILTERS'; payload: { [field: string]: FacetValue[] } }
    | { type: 'SET_PAGE'; payload: number }

function computeNextState(state: State, action: Action): State {
    switch (action.type) {
        case 'SET_SEARCH_VALUE':
            return { ...state, q: action.payload, page: 1 };
        case 'SET_FILTERS':
            return {
                ...state,
                filters: action.payload,
                filterSummary: Object.entries(action.payload).flatMap(([field, facetValues]) =>
                    facetValues.map(({ label, low, high, value }) => ({ field, value, low, high, label }))),
                page: 1
            };
        case 'SET_PAGE':
            return { ...state, page: action.payload };
        default:
            return state;
    }
};


const ToolbarContent: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const findProducts = useSyncExternalWindowStore('emailRecommendationsFindProducts');
    const handleEnterKeyDown = useKeyboardShortcutHandler({ bindings: [{ key: 'Enter', preventDefault: true }] });

    const [state, baseDispatch] = useReducer(reducer, initialState);
    const debouncedFetchRef = useRef(
        debounce((nextState: State) => {
            appDispatch(getFindProductsAction({
                resultsPerPage: 10,
                page: nextState.page,
                q: nextState.q.trim(),
                disableMerchandising: true,
                integratedSpellCorrect: false,
                searchFilters: nextState.filterSummary,
                disableEmptyRequestProtection: true,
            }));
        }, 500)
    );

    const dispatch = (action: Action) => {
        const updatedState = computeNextState(state, action);
        baseDispatch({ payload: updatedState });
        debouncedFetchRef.current(updatedState);
    };

    useEffect(() => debouncedFetchRef.current(state),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        []);

    return (
        <Container>
            <FilterContainer
                onKeyDown={handleEnterKeyDown}
            >
                <ProductSearchBox
                    searchValue={state.q}
                    translation={translations.marketingAutomation!.searchProducts}
                    handleOnSearchChange={(search: string) => {
                        dispatch({ type: 'SET_SEARCH_VALUE', payload: search });
                    }}
                />
                <ProductFilterBox
                    filters={state.filters}
                    updateFilters={(filters: { [field: string]: FacetValue[] }) =>
                        dispatch({ type: 'SET_FILTERS', payload: filters })}
                />
            </FilterContainer>
            {
                state.filterSummary.length > 0
                && <FiltersAppliedChips>
                    {
                        state.filterSummary.map((filter, index) => (
                            <Chip
                                key={index}
                                color='primary'
                                label={`${filter.field}: ${filter.label}`}
                                onDelete={() =>
                                    dispatch({
                                        type: 'SET_FILTERS',
                                        payload: {
                                            ...state.filters,
                                            [filter.field]: state.filters[filter.field].filter(({ value, low, high }: FacetValue) =>
                                                !(value === filter.value) || !(low === filter.low && high === filter.high))
                                        }
                                    })
                                }
                                deleteIcon={<Icons.Close />}
                            />
                        )
                        )
                    }
                </FiltersAppliedChips>
            }
            <FiltersAppliedBox>
                {
                    state.filterSummary.length > 0
                    && <ActionButton
                        onClick={() =>
                            dispatch({ type: 'SET_FILTERS', payload: {} })
                        }
                    >
                        {translations.marketingAutomation!.productsTabListClearFilters}
                    </ActionButton>
                }
            </FiltersAppliedBox>

            {
                (findProducts?.results?.length || 0) > 0
                && <PaginationContainer>
                    <Box>
                        <RoundedPagination
                            page={findProducts?.pagination?.currentPage || 1}
                            count={findProducts?.pagination?.totalPages || 1}
                            onChange={(_: any, page: number) =>
                                dispatch({ type: 'SET_PAGE', payload: page })
                            }
                        />
                    </Box>
                </PaginationContainer>
            }
            {findProducts?.results?.length === 0
                ? <Box sx={{ mt: '20px' }}>
                    <NoData text={translations.marketingAutomation!.productListNoMatchText} />
                </Box>
                : <ProductList
                    products={findProducts?.results || []}
                />}
        </Container>
    );
};

export default ToolbarContent;
