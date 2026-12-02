import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { getWindowItem, setWindowItem } from '@/store/windowStore';
import { SalesExtractionStatus } from '@/enums/sales-extraction-status';
import { PersonalizationProductLookup } from '@/models/PersonalizationProductLookup';
import { SalesExtractionStatusResponse, SystemStatus } from '@/models/PersonalizationSettingsStatus';
import { ExclusionStats, ExclusionStatsResponse, OverallStat } from '@/models/PersonalizationSettingsStats';

dayjs.extend(utc);
dayjs.extend(timezone);

type BoostAdminState = {
    isLoading: boolean;
    isSiblingProductsLoading: boolean;
    status: {
        systemStatus: SystemStatus | null;
        exclusionStats: ExclusionStats | null;
        overallStats: OverallStat[] | null;
    };
    generatorStatusValues: Record<string, string>;
    pullSalesFromData: SalesExtractionStatusResponse;
}

const initialState: BoostAdminState = {
    isLoading: true,
    isSiblingProductsLoading: false,
    status: {
        systemStatus: null,
        exclusionStats: null,
        overallStats: null,
    },
    pullSalesFromData: {
        status: SalesExtractionStatus.FINISHED,
        message: '',
        numSalesPulled: 0,
        numFailedMonths: 0,
        duration: 0,
        completedAt: null
    },
    generatorStatusValues: {
        UNKNOWN: 'Unknown',
        QUEUED_FOR_ORCHESTRATION: 'QueuedForOrchestration',
        STARTING_ORCHESTRATION: 'StartingOrchestration',
        FAILED_ORCHESTRATION: 'FailedOrchestration',
        BUILDING_CONTAINER: 'BuildingContainer',
        RUNNING: 'Running',
        FINISHED: 'Finished',
        FAILED: 'Failed',
        QUEUED_GENERATOR: 'QueuedGenerator',
        RUNNING_GENERATOR: 'RunningGenerator',
        FINISHED_GENERATOR: 'FinishedGenerator',
        FAILED_GENERATOR: 'FailedGenerator',
        COMPLETED: 'Completed',
        CANCELLED_BY_USER: 'CancelledByUser',
        QUEUED_FOR_CANCELLATION: 'QueuedForCancellation',
        UPDATES_PAUSED: 'UpdatesPaused'
    },
};

const boostAdminSlice = createSlice({
    name: 'boostAdminState',
    initialState,
    reducers: {
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setIsSiblingProductsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isSiblingProductsLoading: action.payload
            };
        },
        setStatusExclusionStats: (state, action: PayloadAction<ExclusionStatsResponse>) => {
            const { boostRules, contextualGroupings, acceptablePercentExcludedThreshold, globalExclusions, inactiveProducts, percentExcluded, percentInactive, totalExcluded, totalInactive } = action.payload;
            const boostRulesFormatted = boostRules
                ? Object.keys(boostRules).map(key => ({
                    name: key,
                    value: boostRules[key]
                }))
                : [];
            const contextualGroupingsFormatted = contextualGroupings
                ? Object.keys(contextualGroupings).map(key => ({
                    name: key,
                    value: contextualGroupings[key]
                }))
                : [];
            const globalExclusionsFormatted = globalExclusions
                ? Object.keys(globalExclusions).map(key => ({
                    name: key,
                    value: globalExclusions[key]
                }))
                : [];
            const inactiveProductsFormatted = inactiveProducts
                ? Object.keys(inactiveProducts).map(key => ({
                    name: key,
                    value: inactiveProducts[key]
                }))
                : [];
            return {
                ...state,
                status: {
                    ...state.status,
                    exclusionStats: {
                        boostRules: boostRulesFormatted,
                        contextualGroupings: contextualGroupingsFormatted,
                        inactiveProducts: inactiveProductsFormatted,
                        globalExclusions: globalExclusionsFormatted,
                        percentExcluded,
                        percentInactive,
                        totalExcluded,
                        totalInactive,
                        acceptablePercentExcludedThreshold
                    }
                }
            };
        },
        setStatusOverallStats: (state, action: PayloadAction<{ isAdmin: boolean; stats: OverallStat[] }>) => {
            const priorityRows = ['NumExportedItems', 'NumNonvisibleItems', 'NumExclusions', 'NumUsableItems', 'NumTotalCustomers'];
            const publicItems = [
                'NumExportedItems', 'NumNonvisibleItems', 'NumExclusions', 'NumUsableItems', 'NumTotalCustomers',
                'NumCustomers', 'NumRegisteredCustomersWithPurchases', 'NumRegisteredCustomersInactive', 'NumAnonymousUsers',
                'NumOfUsersBoughtMoreThan10Items', 'NumRawSales', 'NumSales', 'NumUniqueSales', 'NumRawClicks', 'NumClicks',
                'NumUniqueClicks', 'NumAtt1s', 'NumAtt2s', 'NumFilters',
            ];
            const dateStats = [
                'Sales Export Date',
                'ClickStream Export Date',
                'Catalog Export Date',
                'Customers Export Date',
                'Exclusions Export Date',
                'Replacements Export Date',
            ];
            let stats = [
                ...action.payload.stats.filter(item => priorityRows.includes(item.name)),
                ...action.payload.stats.filter(item => !priorityRows.includes(item.name))
            ];
            if (!action.payload.isAdmin) {
                stats = stats.filter(item => publicItems.includes(item.name));
            }
            return {
                ...state,
                status: {
                    ...state.status,
                    overallStats: stats.map(s => ({
                        ...s,
                        stat: dateStats.includes(s.name)
                            ? s.stat ? dayjs(s.stat).local().format('DD MMM YYYY HH:mm:ss') : ''
                            : s.stat,
                        isPublic: publicItems.includes(s.name)
                    }))
                }
            };
        },
        setSystemStatus: (state, action: PayloadAction<SystemStatus>) => {
            return {
                ...state,
                status: {
                    ...state.status,
                    systemStatus: action.payload,
                }
            };
        },
        setProductLookupResults: (_state, action: PayloadAction<PersonalizationProductLookup[]>) => {
            if (action.payload.length === 0) return;
            const productLookupResults = getWindowItem('personalizationProductLookupResults') ?? {};

            const refactoredProducts = { ...productLookupResults };

            action.payload.forEach((product) => {
                const productObj = {
                    id: product.id ?? product.sku,
                    sku: product.sku ?? product.id,
                    name: product.name,
                    imageLink: product.imageLink,
                    siblingIds: product.siblingIds,
                    isExcluded: (product.exclusionCause && product.exclusionCause?.length > 0) ?? false,
                    isInactive: product.exclusionCause?.some(e => e.toLowerCase() === 'isdiscontinued') ?? false
                };
                refactoredProducts[product.id] = productObj;
                refactoredProducts[product.sku] = productObj;
            });

            setWindowItem('personalizationProductLookupResults', refactoredProducts);
        },
        addToProductLookupResults: (_state, action: PayloadAction<PersonalizationProductLookup>) => {
            const productLookupResults = getWindowItem('personalizationProductLookupResults') ?? {};
            const product = action.payload;
            const existingProduct = productLookupResults[product.sku] ?? productLookupResults[product.id];
            const productObj = {
                id: product.id ?? product.sku,
                sku: product.sku ?? product.id,
                name: product.name,
                imageLink: product.imageLink,
                siblingIds: product.siblingIds ?? existingProduct?.siblingIds,
                isExcluded: product.exclusionCause
                    ? product.exclusionCause.length > 0
                    : (existingProduct?.isExcluded ?? false),
                isInactive: product.exclusionCause
                    ? product.exclusionCause.some(e => e.toLowerCase() === 'isdiscontinued')
                    : (existingProduct?.isInactive ?? false)
            };
            setWindowItem('personalizationProductLookupResults', {
                ...productLookupResults,
                [product.sku]: productObj,
                [product.id]: productObj
            });
        },
        setPullSalesFromData: (state, action: PayloadAction<SalesExtractionStatusResponse>) => {
            return {
                ...state,
                pullSalesFromData: action.payload
            };
        }
    }
});

export const {
    setIsLoadingState,
    setIsSiblingProductsLoadingState,
    setStatusExclusionStats,
    setStatusOverallStats,
    setSystemStatus,
    setProductLookupResults,
    addToProductLookupResults,
    setPullSalesFromData
} = boostAdminSlice.actions;

export default boostAdminSlice;
