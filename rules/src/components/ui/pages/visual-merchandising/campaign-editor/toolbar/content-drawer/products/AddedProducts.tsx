import debounce from 'lodash/debounce';
import { PinType } from '@/enums/pinning';
import { useEffect, useReducer, useRef } from 'react';
import { deleteWindowItem } from '@/store/windowStore';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { FacetValue, Product } from '@/models/SearchProducts';
import NoData from '@/components/ui/common/no-data-box/Index';
import Chip from '@/components/ui/common/elements/data-display/Chip';
import ActionButton from '@/components/ui/common/action-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import ProductSearchBox from '@/components/ui/common/product-search-bar/Index';
import { fetchFindProductListAction } from '@/store/campaign-search-products/action';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import RoundedPagination from '@/components/ui/common/elements/navigation/Pagination/RoundedPagination';
import { pinProductAction, unpinProductAction } from '@/store/campaign-editor/enhance-pin-product-action';
import ProductList from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/products/ProductList';
import ProductFilterBox from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/products/ProductFilters';
import { FiltersAppliedChips, FilterContainer, FiltersAppliedBox, Container, PaginationContainer } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/products/styles/AddedProducts.style';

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

const AddedProducts = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { fields, fieldMapByKeyId } = useFields();
    const findProductList = useSyncExternalWindowStore('campaign-findProductList');
    const {
        uiLockState,
        childCampaignEditorFormState,
        currentCampaignIndex,
        experimentLiveState,
        parentCampaignEditorState,
        activeSearchContext
    } = useAppSelector((state: RootState) => state.campaignEditorState);
    const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
    const { addedProductIdsToSlotIndexMap, cursor } = currentCampaign;
    const triggerFilters = parentCampaignEditorState?.triggers?.[activeSearchContext]?.data?.filters ?? [];
    const contextFilters = parentCampaignEditorState?.contexts?.[activeSearchContext]?.data?.filters ?? [];
    const bgFilters = triggerFilters.length > 0 ? triggerFilters : contextFilters;

    const displayFields = fields.reduce((acc, id) => {
        const f = fieldMapByKeyId[id];
        if (
            f.searchable ||
            f.displayed ||
            f.faceted ||
            f.comparable ||
            f.sorted ||
            f.highlighted
        ) {
            acc.push(f.name);
        }
        return acc;
    }, [] as string[]);

    const [state, baseDispatch] = useReducer(reducer, initialState);
    const debouncedFetchRef = useRef(
        debounce((nextState: State) => {
            appDispatch(fetchFindProductListAction({
                resultsPerPage: 10,
                page: nextState.page,
                q: nextState.q.trim(),
                disableMerchandising: true,
                integratedSpellCorrect: false,
                filters: nextState.filterSummary,
                disableEmptyRequestProtection: true,
                bgFilters: bgFilters,
            }, {
                fields: ['id', 'uid', 'sku', 'name', 'price', 'groupId', 'thumbnailImageUrl', 'variants', 'parentImageUrl', 'matchedImageUrl', ...displayFields],  //TODO: Remove it(variants, parentImageUrl) in future with proper verification
            }));
        }, 500)
    );

    const dispatch = (action: Action) => {
        const updatedState = computeNextState(state, action);
        baseDispatch({ payload: updatedState });
        debouncedFetchRef.current(updatedState);
    };

    const handlePinAll = () => {
        const newAddedProducts = findProductList?.results.filter(product => !Object.hasOwn(addedProductIdsToSlotIndexMap, product.groupId)) || [];
        for (let i = 0; i < newAddedProducts.length; i++) {
            appDispatch(pinProductAction(PinType.PIN_TYPE_CURSOR, newAddedProducts[i], cursor + i));
        }
    };

    useEffect(() => {
        debouncedFetchRef.current(state);

        return () => {
            deleteWindowItem('campaign-findProductList');
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <Container>
            <FilterContainer>
                <ProductSearchBox
                    searchValue={state.q}
                    translation={translations.campaignEditor!.searchProducts}
                    handleOnSearchChange={(search: string) => {
                        dispatch({ type: 'SET_SEARCH_VALUE', payload: search });
                    }}
                    isLocked={uiLockState[CampaignEditorSettingsTypes.PRODUCTS]}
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
                    (findProductList?.results?.length || 0) > 0
                    && (state.q.length > 0 || state.filterSummary.length > 0)
                    && <Button
                        size='small'
                        variant='outlined'
                        onClick={handlePinAll}
                    >
                        {translations.campaignEditor!.productsTabListPinAll
                            .replace('__productCount__', `${findProductList?.results.length}`)
                        }
                    </Button>
                }
                {
                    state.filterSummary.length > 0
                    && <ActionButton
                        onClick={() =>
                            dispatch({ type: 'SET_FILTERS', payload: {} })
                        }
                    >
                        {translations.campaignEditor!.productsTabListClearFilters}
                    </ActionButton>
                }
            </FiltersAppliedBox>

            {
                (findProductList?.results?.length || 0) > 0
                && <PaginationContainer>
                    <Box>
                        <RoundedPagination
                            disabled={uiLockState[CampaignEditorSettingsTypes.PRODUCTS]}
                            page={findProductList?.pagination.currentPage}
                            count={findProductList?.pagination.totalPages}
                            onChange={(_: any, page: number) =>
                                dispatch({ type: 'SET_PAGE', payload: page })
                            }
                        />
                    </Box>
                </PaginationContainer>
            }
            {(findProductList && findProductList?.results?.length === 0)
                ? <Box sx={{ mt: '20px' }}>
                    <NoData text={translations.campaignEditor!.productListNoMatchText} />
                </Box>
                : <ProductList
                    products={findProductList?.results || []}
                    onItemSelect={(product: Product) => {
                        if (!Object.hasOwn(addedProductIdsToSlotIndexMap, product.groupId)) {
                            appDispatch(pinProductAction(PinType.PIN_TYPE_CURSOR, product, cursor));
                        } else {
                            appDispatch(unpinProductAction(product));
                        }
                    }}
                    type='AddedProducts'
                />}
        </Container>
    );
};

export default AddedProducts;
