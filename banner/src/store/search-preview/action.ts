import { AppThunk } from '@/store';
import { UserRole } from '@/enums/user-roles';
import { getForId } from '@/services/api/campaigns';
import { Product, Facet } from '@/models/PreviewProducts';
import { getPreviewProducts } from '@/services/api/product-list';
import { getExperimentsAction } from '@/store/experiments/action';
import { handleErrorAction } from '@/store/responseHandling/action';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import SearchConfigurationName from '@/enums/search-configuration-name';
import { SearchPreviewSettingsTypes } from '@/enums/search-preview-navigation-types';
import { SearchPreviewProductFeatures } from '@/enums/search-preview-product-features';
import { setActiveSection, addToSelectedFields, removeFromSelectedFields, setPreviewProducts, ProductCardSettings, updateProductCardSettings, setExperimentalSorting, ExperimentalSort, updateProductFeatures, toggleFacetDrawer, setSelectedFacets, toggleViewDetailModal, toggleContentDrawer, setIsLoadingState, setInitializedSearchPreviewState, setApplicableFacets, setPreviewRequestPayload, setExperimentVariationState, setFacetDisplayState, setIsHybridSearchState, setBoostMatchesMap, setHardSortMatchesMap } from '@/store/search-preview/slice';

type UrlParamTypeArray = { key: string, value: string }[];
type PreviewRequestPayload = { [parameter: string]: UrlParamTypeArray | string };

// Links disagree on encoding: SearchBar and ZeroSearchResults pre-encode values that router.push encodes again,
// so one more decode is needed here, while CampaignRibbon encodes once, so a value like "25% off" is already
// plain text by now. Keep the value as received when it is not a valid encoding.
const safeDecode = (value: string) => {
    try {
        return decodeURIComponent(value);
    } catch {
        return value;
    }
};

const urlToPreviewRequestPayload = (urlQueryParams: { key: string, value: string }[]) => {
    const requestPayload: PreviewRequestPayload = {};
    const filters: UrlParamTypeArray = [], sort: UrlParamTypeArray = [];

    urlQueryParams.forEach(({ key, value }) => {
        const modifiedValue = safeDecode(value);
        if (key.startsWith('filter.')) filters.push({ key, value: modifiedValue });
        else if (key.startsWith('sort.')) sort.push({ key, value: modifiedValue });
        else if (key !== 'siteId') {
            requestPayload[key] = modifiedValue;
        }
    });
    requestPayload.filters = filters;
    requestPayload.sort = sort;
    return requestPayload;
};

export const setActiveSectionAction = (section: SearchPreviewSettingsTypes) =>
    (dispatch: any) => dispatch(setActiveSection(section));

export const toggleContentDrawerAction = (openContentDrawer: boolean) =>
    (dispatch: any) => dispatch(toggleContentDrawer(openContentDrawer));

export const toggleFacetDrawerAction = (openFacetDrawer: boolean) =>
    (dispatch: any) => dispatch(toggleFacetDrawer(openFacetDrawer));

export const addToSelectedFieldsAction = (field: string, label: string) =>
    (dispatch: any, getState: any) => {
        const { searchPreviewState: { selectedFields } } = getState();
        dispatch(addToSelectedFields({ field, label }));
        dispatch(trackUserflowEventAction('search_preview_fields_selected', {
            selection: field,
            allSelections: [...Object.keys(selectedFields), field]
        }, true));
    };

export const removeFromSelectedFieldsAction = (field: string) =>
    (dispatch: any, getState: any) => {
        const { searchPreviewState: { selectedFields } } = getState();
        dispatch(removeFromSelectedFields(field));
        dispatch(trackUserflowEventAction('search_preview_fields_deselected', {
            deselection: field,
            allSelections: Object.keys(selectedFields).filter(f => f !== field)
        }, true));
    };

export const updateProductCardSettingsAction = (setting: ProductCardSettings) =>
    (dispatch: any) => {
        dispatch(updateProductCardSettings(setting));
        dispatch(trackUserflowEventAction('search_preview_product_card_option', { selection: JSON.stringify(setting) }, true));
    };

export const toggleViewDetailModalAction = (isOpen: boolean, product: Product | null) =>
    (dispatch: any) => dispatch(toggleViewDetailModal({ isOpen, product }));

export const setFacetDisplayStateAction = (facet: string, facetState: { isCollapsed: boolean, isExpanded: boolean }) =>
    (dispatch: any) => dispatch(setFacetDisplayState({ facet, facetState }));

export const setApplicableFacetsAction = (facets: Facet[]): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { searchPreviewState: { selectedFacets }, translationState: { translations } } = getState();
            const applicableFacets = facets.map((facet: Facet) => {
                const facetCopy = JSON.parse(JSON.stringify(facet));

                /*
                    Transforming response obj to build viewable object for type hierarchy facets
                    Example siteId: bikeshoes.com, facet: categories_hierarchy
                    
                    structure received from api
                    {
                        "type": "hierarchy",
                        "multiple": "single",
                        "facet_active": 1,
                        "hierarchyDelimiter": ">",
                        "values": [
                            {
                                "active": false,
                                "type": "value",
                                "value": "Helmets>Men's",
                                "label": "Men's",
                                "count": 173
                            },
                            {
                                "active": false,
                                "type": "value",
                                "value": "Helmets>Women's",
                                "label": "Women's",
                                "count": 139
                            },
                        ]
                    }

                    strcture transformed to
                    {
                        "type": "hierarchy",
                        "multiple": "single",
                        "facet_active": 1,
                        "hierarchyDelimiter": ">",
                        "values": [
                            {
                                "value": "",
                                "label": "View All",
                                "active": false,
                                "level": 0
                            },
                            {
                                "value": "Helmets",
                                "label": "Helmets",
                                "active": true,
                                "level": 1
                            },
                            {
                                "active": false,
                                "type": "value",
                                "value": "Helmets>Men's",
                                "label": "Men's",
                                "count": 173,
                                "level": 2
                            },
                            {
                                "active": false,
                                "type": "value",
                                "value": "Helmets>Women's",
                                "label": "Women's",
                                "count": 139,
                                "level": 2
                            },
                        ]
                    }
                */
                if (facetCopy.type === 'hierarchy' && selectedFacets[facetCopy.field]) {
                    const facetValue = JSON.parse(selectedFacets[facetCopy.field]?.[0]?.value ?? JSON.stringify([]));
                    const levels = facetValue?.[0]?.split(facetCopy.hierarchyDelimiter) ?? [];

                    for (let i = levels.length; i > 0; i--) {
                        facetCopy.values.unshift({
                            value: levels.slice(0, i).join(facetCopy.hierarchyDelimiter),
                            label: levels[i - 1],
                            active: i === levels.length
                        });
                    };

                    facetCopy.values.forEach((value: any) => {
                        value.level = value.value.split(facetCopy.hierarchyDelimiter).length;
                    });

                    facetCopy.values.unshift({
                        value: '',
                        label: translations.searchPreview!.facetsHierarchyFieldLabel,
                        active: false,
                        level: 0
                    });
                }
                return facetCopy;
            });

            dispatch(setApplicableFacets(applicableFacets));
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getPreviewProductsAction = (payload: PreviewRequestPayload): AppThunk =>
    async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } }, experimentsState: { experiments } } = getState();
            const params = new URLSearchParams();

            //Fix Payload
            params.append('siteId', siteId);
            params.append('explain', `${1}`);
            params.append('preview', `${1}`);
            params.append('backend', 'saluki');
            params.append('resultsFormat', 'native');
            params.append('resultsPerPage', `${36}`);
            params.append('redirectResponse', 'full');
            params.append('includeBoostMatches', 'true');
            params.append('disableEmptyRequestProtection', `${1}`);

            //Dynamic Payload
            Object.entries(payload).forEach(([paramKey, paramValue]) => {
                if (Array.isArray(paramValue)) paramValue.forEach(({ key, value }) => params.append(key, value));
                else if (paramValue !== '') params.append(paramKey, paramValue);
            });
            dispatch(setIsLoadingState(true));

            const response = await getPreviewProducts(siteId, {}, params);
            if (response.status === 200) {

                let hasUnpinningRules = false;
                const pins = response.data?.debug?.explain?.merchandising?.curate?.rank ?? {};
                if (pins?.count > 0) {
                    const { data: { unpinningRules } } = await getForId(siteId, pins?.id ?? 0);
                    hasUnpinningRules = unpinningRules?.length > 0;
                }

                //its default called everytime, but not in case of experiments
                dispatch(setPreviewRequestPayload(payload));
                if (response.data?.merchandising?.experiments?.length > 0 && !experiments) dispatch(getExperimentsAction());
                dispatch(setApplicableFacetsAction(response.data.facets));
                dispatch(setPreviewProducts({
                    ...response.data,
                    searchQuery: (payload.q as string) ?? '',
                    hasUnpinningRules
                }));
                dispatch(setExperimentVariationState(response.data?.merchandising?.experiments?.[0]?.variationId ?? null));

                const boostMatchesMap = response.data.boostMatches?.rules.reduce<Record<string, Set<string>>>((map, rule) => {
                    if (rule.type === 'boost') {
                        const id = JSON.stringify({ field: rule.field, operator: rule.operator, operand: rule.operand });
                        map[id] = new Set(rule.productIds);
                        return map;
                    };
                    return map;
                }, {}) || {};

                const hardSortMatchesMap = response.data.boostMatches?.rules.reduce<Record<string, Set<string>>>((map, rule) => {
                    if (rule.type === 'hardSort') {
                        const id = JSON.stringify({ field: rule.field, operator: rule.operator, operand: rule.operand });
                        map[id] = new Set(rule.productIds);
                        return map;
                    };
                    return map;
                }, {}) || {};

                dispatch(setBoostMatchesMap(boostMatchesMap));
                dispatch(setHardSortMatchesMap(hardSortMatchesMap));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(setIsLoadingState(false));
        }
    };

export const initializeSearchPreviewAction = (urlQueryParams: { key: string, value: string }[] = []): AppThunk =>
    async (dispatch, getState) => {
        try {
            const {
                websitesState: { selectedWebsite: { siteId } },
                searchConfigurationsState: { searchConfigurations },
                searchPreviewState: { previewRequestPayload },
                usersState: { orgLevelRoles }
            } = getState();

            const productFeatures = (previewRequestPayload.productFeatures as { key: string, value: string }[])
                .filter(feature => !['integratedSpellCorrect', 'intellisuggest'].includes(feature.key)) ?? [];

            const isIntegratedSpellCorrectionEnabled = searchConfigurations?.[SearchConfigurationName.DISABLE_SPELL_CORRECTION]
                ? searchConfigurations?.[SearchConfigurationName.DISABLE_SPELL_CORRECTION]?.value === '0'
                : true;

            const isHybridEnabled = searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_ENABLED]?.value === '1';
            dispatch(updateProductFeatures({
                [SearchPreviewProductFeatures.SPELL_CORRECTION]: {
                    isChecked: isIntegratedSpellCorrectionEnabled //ISP Feature, should be default checked or unchecked
                }
            }));

            productFeatures.push({
                key: 'integratedSpellCorrect',
                value: `${isIntegratedSpellCorrectionEnabled}`
            });

            const updatedPreviewRequestPayload: PreviewRequestPayload = {
                productFeatures: productFeatures,
                isHybridEnabled: isHybridEnabled ? 'true' : 'false',
                ...([UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].some((role) => orgLevelRoles?.includes(role))
                    ? { experimentalMode: previewRequestPayload?.experimentalMode ?? '' }
                    : {}
                ),
                ...urlToPreviewRequestPayload(urlQueryParams)
            };

            const filters = updatedPreviewRequestPayload.filters as { key: string; value: string }[];
            const computeSelectedFacetsFromUrl: { [facet: string]: { type: string, value: string }[] } = {};

            let index = 0;
            //generating selectedFacets from url on first load (if url contains facets)
            while (index < filters.length) {
                const [_, fieldName, type] = filters[index].key.split('.');
                computeSelectedFacetsFromUrl[fieldName] = computeSelectedFacetsFromUrl[fieldName] || [];

                if (type === 'low') {
                    computeSelectedFacetsFromUrl[fieldName].push({
                        type: 'multi',
                        value: JSON.stringify([filters[index].value, filters[index + 1].value])
                    });
                    index += 1; //every filter with low, will have consecutive high  
                }
                else {
                    computeSelectedFacetsFromUrl[fieldName].push({
                        type: 'single',
                        value: JSON.stringify([filters[index].value])
                    });
                }
                index += 1;
            }

            delete updatedPreviewRequestPayload.variationId;
            dispatch(setInitializedSearchPreviewState({
                siteId: siteId,
                selectedFacets: computeSelectedFacetsFromUrl,
                previewRequestPayload: updatedPreviewRequestPayload,
                isHybridSearch: isHybridEnabled
            }));
            dispatch(getPreviewProductsAction(updatedPreviewRequestPayload));
        }
        catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

//paginate data from explain api
export const setPaginationAction = (page: number): AppThunk =>
    async (dispatch, getState) => {
        const { searchPreviewState: { previewRequestPayload } } = getState();
        const newPreviewRequestPayload: PreviewRequestPayload = {
            ...previewRequestPayload,
            page: `${page}`
        };

        dispatch(getPreviewProductsAction(newPreviewRequestPayload));
    };

//sort data from explain api based on sorting provided
export const setSortByAction = (order: string): AppThunk =>
    async (dispatch, getState) => {
        const { searchPreviewState: { previewRequestPayload } } = getState();
        const newPreviewRequestPayload: PreviewRequestPayload = {
            ...previewRequestPayload,
            sort: order !== 'default' ? [{ key: `sort.${JSON.parse(order)[0]}`, value: JSON.parse(order)[1] }] : [],
            page: `${1}` //resetting page
        };

        delete newPreviewRequestPayload.variationId;
        dispatch(getPreviewProductsAction(newPreviewRequestPayload));
    };

//query data from explain api based on search
export const setSearchQueryAction = (query: string): AppThunk =>
    async (dispatch, getState) => {
        const { searchPreviewState: { previewRequestPayload } } = getState();
        const newPreviewRequestPayload: PreviewRequestPayload = {
            ...previewRequestPayload,
            filters: [], //resetting filters
            sort: [], //resetting sorts
            tag: '', //resetting tag
            q: query,
            page: `${1}`
        };

        delete newPreviewRequestPayload.variationId;
        dispatch(setSelectedFacets({})); //resetting state on search
        dispatch(getPreviewProductsAction(newPreviewRequestPayload));
    };

//setting facets in the state and passed them as filters in explain api
export const setSelectedFacetsAction = (selectedFacets: { [field: string]: { type: string, value: string }[] }): AppThunk =>
    async (dispatch, getState) => {
        const { searchPreviewState: { previewRequestPayload } } = getState();
        const filters: { key: string, value: string }[] = [];

        Object.entries(selectedFacets).forEach(([fieldName, fieldValues]) => {
            fieldValues.forEach(({ type, value }) => {
                const parsedValue = JSON.parse(value);
                if (type === 'multi') { //facetValue array is having 2 values in arr i.e low & high
                    filters.push({
                        key: `filter.${fieldName}.low`,
                        value: parsedValue[0]
                    });
                    filters.push({
                        key: `filter.${fieldName}.high`,
                        value: parsedValue[1]
                    });
                }
                else { //facetValue array is having single value
                    filters.push({
                        key: `filter.${fieldName}`,
                        value: parsedValue[0]
                    });
                }
            });
        });

        const newPreviewRequestPayload: PreviewRequestPayload = {
            ...previewRequestPayload,
            filters: filters,
            page: `${1}`
        };

        delete newPreviewRequestPayload.variationId;
        dispatch(setSelectedFacets(selectedFacets));
        dispatch(getPreviewProductsAction(newPreviewRequestPayload));
    };

//setting flag in explain api based on enable/disable of product feature
export const updateProductFeaturesAction = (features: { [key: string]: { isChecked: boolean } }): AppThunk =>
    async (dispatch, getState) => {
        const { searchPreviewState: { previewRequestPayload, productFeatures } } = getState();

        const updatedProductFeatures = { ...productFeatures, ...features };
        const featureArr: { key: string, value: string }[] = [], checkedFeatureArr = [];
        [
            SearchPreviewProductFeatures.MERCHANDISING,
            SearchPreviewProductFeatures.QUERY_REPLACEMENTS
        ].forEach((feature) => {
            if (updatedProductFeatures[feature] && !updatedProductFeatures[feature].isChecked)
                featureArr.push({ key: `disable${feature[0].toUpperCase() + feature.slice(1)}`, value: `${1}` });
            else checkedFeatureArr.push(feature);
        });

        //specific usecase with intellisuggest, if disable then we are passing 0
        if (updatedProductFeatures[SearchPreviewProductFeatures.INTELLISUGGEST_ELEVATIONS] && !updatedProductFeatures[SearchPreviewProductFeatures.INTELLISUGGEST_ELEVATIONS].isChecked)
            featureArr.push({ key: 'intellisuggest', value: `${0}` });

        //specific usecase with spell correction, passing 'integratedSpellCorrect' as key
        if (updatedProductFeatures[SearchPreviewProductFeatures.SPELL_CORRECTION]) {
            featureArr.push({ key: 'integratedSpellCorrect', value: `${updatedProductFeatures.spellCorrection.isChecked ? 1 : 0}` });
        }

        if (updatedProductFeatures[SearchPreviewProductFeatures.SPELL_CORRECTION].isChecked) {
            checkedFeatureArr.push(SearchPreviewProductFeatures.SPELL_CORRECTION);
        }

        const newPreviewRequestPayload: PreviewRequestPayload = {
            ...previewRequestPayload,
            productFeatures: featureArr
        };

        delete newPreviewRequestPayload.variationId;
        dispatch(updateProductFeatures(updatedProductFeatures));
        dispatch(getPreviewProductsAction(newPreviewRequestPayload));
        dispatch(trackUserflowEventAction('search_preview_product_feature_option', { selections: checkedFeatureArr.toLocaleString() }, true));
    };

//setting filter in explain api whether search is discrete-strict or discrete-loose
export const setExperimentalSortingAction = (experimentalSort: ExperimentalSort): AppThunk =>
    async (dispatch, getState) => {
        const { searchPreviewState: { previewRequestPayload } } = getState();
        const newPreviewRequestPayload: PreviewRequestPayload = {
            ...previewRequestPayload,
            experimentalMode: experimentalSort
        };

        delete newPreviewRequestPayload.variationId;
        dispatch(setExperimentalSorting(experimentalSort));
        dispatch(getPreviewProductsAction(newPreviewRequestPayload));
        dispatch(trackUserflowEventAction('search_preview_experimental_sort_option', { selection: experimentalSort }, true));
    };

//fetching data from explain api based on variation id provided
export const setExperimentVariationAction = (variationId: string): AppThunk =>
    async (dispatch, getState) => {
        const { searchPreviewState: { previewRequestPayload } } = getState();
        const newPreviewRequestPayload: PreviewRequestPayload = {
            ...previewRequestPayload,
            variationId: variationId,
            page: `${1}`
        };
        dispatch(setExperimentVariationState(variationId));
        dispatch(getPreviewProductsAction(newPreviewRequestPayload));
    };

export const toggleHybridSearchStateAction = (selectedValue: string): AppThunk =>
    async (dispatch, getState) => {
        const { searchPreviewState: { previewRequestPayload } } = getState();
        const newPreviewRequestPayload = {
            ...previewRequestPayload,
            isHybridEnabled: selectedValue === '1' ? 'true' : 'false'
        };

        dispatch(setIsHybridSearchState(selectedValue === '1'));
        dispatch(getPreviewProductsAction(newPreviewRequestPayload));
    };
