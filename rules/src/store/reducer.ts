import TableState from '@/models/TableState';
import { HYDRATE } from 'next-redux-wrapper';
import { getParamFromURL } from '@/utils/url';
import combinedReducer from '@/store/combinedReducer';
import { getLocalStorageItem } from '@/utils/localStorage';
import SearchPreviewPageState from '@/models/SearchPreviewPageState';
import { ReportingDates, DEFAULT_REPORTING_PERIOD } from '@/store/insights/slice';

const reducer = (state: ReturnType<typeof combinedReducer>, action: any) => {
    if (action.type === HYDRATE) {
        const groupedSynonymsTableState = getLocalStorageItem('TableState_GroupedSynonyms') as TableState;
        const oneWaySynonymsTableState = getLocalStorageItem('TableState_OneWaySynonyms') as TableState;
        const redirectsTableState = getLocalStorageItem('TableState_Redirects') as TableState;
        const exactMatchTableState = getLocalStorageItem('TableState_ExactMatch') as TableState;
        const internalIPsTableState = getLocalStorageItem('TableState_InternalIPs') as TableState;
        const userManagementTableState = getLocalStorageItem('TableState_UserManagement') as TableState;
        const queryReplacementsTableState = getLocalStorageItem('TableState_QueryReplacements') as TableState;
        const ignoreTermsTableState = getLocalStorageItem('TableState_IgnoreTerms') as TableState;
        const spellCorrectionBlocklistTableState = getLocalStorageItem('TableState_SpellCorrectionBlocklist') as TableState;
        const backgroundFiltersTableState = getLocalStorageItem('TableState_BackgroundFilters') as TableState;
        const searchPreviewPageState = getLocalStorageItem(`PageState_SearchPreview_${getParamFromURL('siteId')}`) as SearchPreviewPageState;
        const campaignsTableState = getLocalStorageItem('TableState_Campaigns') as TableState;
        const fieldFiltersTableState = getLocalStorageItem('TableState_FieldFilter') as TableState;
        const productFiltersTableState = getLocalStorageItem('TableState_ProductFilter') as TableState;
        const fieldSettingsTableState = getLocalStorageItem('TableState_FieldSettings') as TableState;
        const personalizationSettingsStatusBoostRulesTableState = getLocalStorageItem('TableState_PersonalizationSettings_StatusBoostRuleTable') as TableState;
        const personalizationSettingsStatusContextualGroupingsTableState = getLocalStorageItem('TableState_PersonalizationSettings_StatusContextualGroupingsTable') as TableState;
        const personalizationSettingsStatusGlobalExclusionsTableState = getLocalStorageItem('TableState_PersonalizationSettings_StatusGlobalExclusionsTable') as TableState;
        const personalizationSettingsStatusInactiveProductsTableState = getLocalStorageItem('TableState_PersonalizationSettings_StatusInactiveProductsTable') as TableState;
        const emailRecommendationProfilesTableState = getLocalStorageItem('TableState_EmailRecommendationProfiles') as TableState;
        const categorySettingsTableState = getLocalStorageItem('TableState_PersonalizationSettings_CategorySettingsTable') as TableState;
        const personalizationSettingsSimilarProductsTableState = getLocalStorageItem('TableState_PersonalizationSettings_SimilarProductsTable') as TableState;
        const personalizationSettingsGlobalBlockedBrandsTableState = getLocalStorageItem('TableState_PersonalizationSettings_GlobalBlockedBrandsTable') as TableState;
        const personalizationSettingsBoostedBrandRulesTableState = getLocalStorageItem('TableState_PersonalizationSettings_BoostedBrandRulesTable') as TableState;
        const personalizationSettingsGlobalBoostedRulesTableState = getLocalStorageItem('TableState_PersonalizationSettings_GlobalBoostedRulesTable') as TableState;
        const personalizationSettingsCategoryRulesTableState = getLocalStorageItem('TableState_PersonalizationSettings_CategoryRulesTable') as TableState;
        const personalizationSettingsCrossSellProductRulesTableState = getLocalStorageItem('TableState_PersonalizationSettings_CrossSellProductRulesTable') as TableState;
        const personalizationSettingsGlobalExcludedRulesTableState = getLocalStorageItem('TableState_PersonalizationSettings_GlobalExcludedRulesTable') as TableState;
        const personalizationSettingsGlobalInactiveRulesTableState = getLocalStorageItem('TableState_PersonalizationSettings_GlobalInactiveRulesTable') as TableState;
        const bundleRecommendationProfilesTableState = getLocalStorageItem('TableState_BundleRecommendationProfiles') as TableState;
        const copiedCampaignTableState = getLocalStorageItem('TableState_CopiedCampaign') as TableState;
        const siteRecommendationProfilesTableState = getLocalStorageItem('TableState_SiteRecommendationProfiles') as TableState;
        const autoCompleteBlockListTableState = getLocalStorageItem('TableState_autoCompleteBlockList') as TableState;
        const dataSyncTableState = getLocalStorageItem('TableState_DataSync') as TableState;
        const isSignInPreviouslyAttempted = getLocalStorageItem('SignedIn');
        const reportingDates = getLocalStorageItem('Reporting_Dates') as ReportingDates | null;
        const insightsHubDates = getLocalStorageItem('InsightsHub_Dates') as ReportingDates | null;

        const nextState = {
            ...state,
            ...action.payload,
            usersState: {
                ...state.usersState,
                isLoading: action.payload.usersState.isLoading,
                isUserManagementLoading: action.payload.usersState.isUserManagementLoading,
                tableState: {
                    ...action.payload.usersState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: userManagementTableState?.pagination?.pageSize ?? action.payload.usersState.tableState.pagination.pageSize
                    },
                    sorting: userManagementTableState?.sorting ?? action.payload.usersState.tableState.sorting
                }
            },
            notificationsState: { ...state.notificationsState },
            extractorSizesState: { ...state.extractorSizesState },
            transformerSizesState: { ...state.transformerSizesState },
            userFlowState: { ...state.userFlowState },
            churnZeroState: { ...state.churnZeroState },
            authState: {
                ...state.authState,
                isSignInPreviouslyAttempted: isSignInPreviouslyAttempted ?? false
            },
            websitesState: { ...state.websitesState },
            servicePlanState: { ...state.servicePlanState },
            appConfigState: {
                ...action.payload.appConfigState,
                isLaunchDarklyReady: state.appConfigState.isLaunchDarklyReady,
                isTabVisible: state.appConfigState.isTabVisible,
            },
            insightsState: {
                ...action.payload.insightsState,
                ...state.insightsState,
                // Nothing saved, or saved before the period existed: use the default preset
                reportingDates: reportingDates?.period ? reportingDates : { period: DEFAULT_REPORTING_PERIOD },
                insightsHubDates: insightsHubDates?.period ? insightsHubDates : { period: DEFAULT_REPORTING_PERIOD },
            },
            featurePermissionsState: { ...state.featurePermissionsState },
            feedsState: { ...state.feedsState, openDataSourceDialog: false },
            shopifyEtlState: { ...state.shopifyEtlState },
            searchConfigurationsState: {
                ...state.searchConfigurationsState,
                formState: action.payload.searchConfigurationsState.formState
            },
            dataSyncEtlInfoState: {
                ...state.dataSyncEtlInfoState,
                tableState: {
                    ...state.dataSyncEtlInfoState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: dataSyncTableState?.pagination?.pageSize ?? action.payload.dataSyncEtlInfoState.tableState.pagination.pageSize
                    },
                    sorting: dataSyncTableState?.sorting ?? action.payload.dataSyncEtlInfoState.tableState.sorting
                },
                copiedCampaignTableState: {
                    ...state.dataSyncEtlInfoState.copiedCampaignTableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: copiedCampaignTableState?.pagination?.pageSize ?? action.payload.dataSyncEtlInfoState.copiedCampaignTableState.pagination.pageSize
                    },
                    sorting: copiedCampaignTableState?.sorting ?? action.payload.dataSyncEtlInfoState.copiedCampaignTableState.sorting
                },
            },
            synonymsState: {
                ...action.payload.synonymsState,
                groupedTableState: {
                    ...action.payload.synonymsState.groupedTableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: groupedSynonymsTableState?.pagination?.pageSize ?? action.payload.synonymsState.groupedTableState.pagination.pageSize
                    },
                    sorting: groupedSynonymsTableState?.sorting ?? action.payload.synonymsState.groupedTableState.sorting
                },
                oneWayTableState: {
                    ...action.payload.synonymsState.oneWayTableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: oneWaySynonymsTableState?.pagination?.pageSize ?? action.payload.synonymsState.oneWayTableState.pagination.pageSize
                    },
                    sorting: oneWaySynonymsTableState?.sorting ?? action.payload.synonymsState.oneWayTableState.sorting
                },
            },
            redirectsState: {
                ...action.payload.redirectsState,
                tableState: {
                    ...action.payload.redirectsState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: redirectsTableState?.pagination?.pageSize ?? action.payload.redirectsState.tableState.pagination.pageSize
                    },
                    sorting: redirectsTableState?.sorting ?? action.payload.redirectsState.tableState.sorting
                }
            },
            exactMatchesState: {
                ...action.payload.exactMatchesState,
                tableState: {
                    ...action.payload.exactMatchesState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: exactMatchTableState?.pagination?.pageSize ?? action.payload.exactMatchesState.tableState.pagination.pageSize
                    },
                    sorting: exactMatchTableState?.sorting ?? action.payload.exactMatchesState.tableState.sorting
                }
            },
            queryReplacementsState: {
                ...action.payload.queryReplacementsState,
                tableState: {
                    ...action.payload.queryReplacementsState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: queryReplacementsTableState?.pagination?.pageSize ?? action.payload.queryReplacementsState.tableState.pagination.pageSize
                    },
                    sorting: queryReplacementsTableState?.sorting ?? action.payload.queryReplacementsState.tableState.sorting
                }
            },
            bundleRecommendationProfilesState: {
                ...action.payload.bundleRecommendationProfilesState,
                tableState: {
                    ...action.payload.bundleRecommendationProfilesState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: bundleRecommendationProfilesTableState?.pagination?.pageSize ?? action.payload.bundleRecommendationProfilesState.tableState.pagination.pageSize
                    },
                    sorting: bundleRecommendationProfilesTableState?.sorting ?? action.payload.bundleRecommendationProfilesState.tableState.sorting
                }
            },
            siteRecommendationProfilesState: {
                ...action.payload.siteRecommendationProfilesState,
                tableState: {
                    ...action.payload.siteRecommendationProfilesState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: siteRecommendationProfilesTableState?.pagination?.pageSize ?? action.payload.siteRecommendationProfilesState.tableState.pagination.pageSize
                    },
                    sorting: siteRecommendationProfilesTableState?.sorting ?? action.payload.siteRecommendationProfilesState.tableState.sorting
                }
            },
            ignoreTermsState: {
                ...action.payload.ignoreTermsState,
                tableState: {
                    ...action.payload.ignoreTermsState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: ignoreTermsTableState?.pagination?.pageSize ?? action.payload.ignoreTermsState.tableState.pagination.pageSize
                    },
                    sorting: ignoreTermsTableState?.sorting ?? action.payload.ignoreTermsState.tableState.sorting
                }
            },
            spellCorrectionBlocklistState: {
                ...action.payload.spellCorrectionBlocklistState,
                tableState: {
                    ...action.payload.spellCorrectionBlocklistState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: spellCorrectionBlocklistTableState?.pagination?.pageSize ?? action.payload.spellCorrectionBlocklistState.tableState.pagination.pageSize
                    },
                    sorting: spellCorrectionBlocklistTableState?.sorting ?? action.payload.spellCorrectionBlocklistState.tableState.sorting
                }
            },
            backgroundFiltersState: {
                ...action.payload.backgroundFiltersState,
                tableState: {
                    ...action.payload.backgroundFiltersState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: backgroundFiltersTableState?.pagination?.pageSize ?? action.payload.backgroundFiltersState.tableState.pagination.pageSize
                    },
                    sorting: backgroundFiltersTableState?.sorting ?? action.payload.backgroundFiltersState.tableState.sorting
                }
            },
            autoCompleteBlockListState: {
                ...action.payload.autoCompleteBlockListState,
                tableState: {
                    ...action.payload.autoCompleteBlockListState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: autoCompleteBlockListTableState?.pagination?.pageSize ?? action.payload.autoCompleteBlockListState.tableState.pagination.pageSize
                    },
                    sorting: autoCompleteBlockListTableState?.sorting ?? action.payload.autoCompleteBlockListState.tableState.sorting
                }
            },
            fieldsState: {
                ...action.payload.fieldsState,
                isLoading: state.fieldsState.isLoading,
                fields: state.fieldsState.fields,
                fieldMapByKeyName: state.fieldsState.fieldMapByKeyName,
                fieldMapByKeyId: state.fieldsState.fieldMapByKeyId,
                pinnedFiltersTableState: {
                    ...action.payload.fieldsState.pinnedFiltersTableState,
                },
                smartSortedFiltersTableState: {
                    ...action.payload.fieldsState.smartSortedFiltersTableState
                },
                beaconBoostFields: state.fieldsState.beaconBoostFields,
                fieldSettingsTableState: {
                    ...action.payload.fieldsState.fieldSettingsTableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: fieldSettingsTableState?.pagination?.pageSize ?? action.payload.fieldsState.fieldSettingsTableState.pagination.pageSize
                    },
                    sorting: fieldSettingsTableState?.sorting ?? action.payload.fieldsState.fieldSettingsTableState.sorting
                }
            },
            searchPreviewState: {
                ...action.payload.searchPreviewState,
                ...(searchPreviewPageState ? searchPreviewPageState : {})
            },
            reportingConfigState: {
                ...action.payload.reportingConfigState,
                authToken: state.reportingConfigState.authToken,
                legacyAuthToken: state.reportingConfigState.legacyAuthToken,
            },
            campaignsState: {
                ...action.payload.campaignsState,
                tableState: {
                    ...action.payload.campaignsState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: campaignsTableState?.pagination?.pageSize ?? action.payload.campaignsState.tableState.pagination.pageSize
                    },
                    sorting: campaignsTableState?.sorting ?? action.payload.campaignsState.tableState.sorting
                }
            },
            fieldFiltersState: {
                ...action.payload.fieldFiltersState,
                tableState: {
                    ...action.payload.fieldFiltersState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: fieldFiltersTableState?.pagination?.pageSize ?? action.payload.fieldFiltersState.tableState.pagination.pageSize
                    },
                    sorting: fieldFiltersTableState?.sorting ?? action.payload.fieldFiltersState.tableState.sorting
                }
            },
            productFiltersState: {
                ...action.payload.productFiltersState,
                tableState: {
                    ...action.payload.productFiltersState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: productFiltersTableState?.pagination?.pageSize ?? action.payload.productFiltersState.tableState.pagination.pageSize
                    },
                    sorting: productFiltersTableState?.sorting ?? action.payload.productFiltersState.tableState.sorting
                }
            },
            emailRecommendationProfilesState: {
                ...action.payload.emailRecommendationProfilesState,
                tableState: {
                    ...action.payload.emailRecommendationProfilesState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: emailRecommendationProfilesTableState?.pagination?.pageSize ?? action.payload.emailRecommendationProfilesState.tableState.pagination.pageSize
                    },
                    sorting: emailRecommendationProfilesTableState?.sorting ?? action.payload.emailRecommendationProfilesState.tableState.sorting
                }
            },
            personalizationSettingsSimilarProductRulesState: {
                ...action.payload.personalizationSettingsSimilarProductRulesState,
                tableState: {
                    ...action.payload.personalizationSettingsSimilarProductRulesState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: personalizationSettingsSimilarProductsTableState?.pagination?.pageSize ?? action.payload.personalizationSettingsSimilarProductRulesState.tableState.pagination.pageSize
                    },
                    sorting: personalizationSettingsSimilarProductsTableState?.sorting ?? action.payload.personalizationSettingsSimilarProductRulesState.tableState.sorting
                }
            },
            personalizationSettingsCategorySettingsState: {
                ...action.payload.personalizationSettingsCategorySettingsState,
                tableState: {
                    ...action.payload.personalizationSettingsCategorySettingsState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: categorySettingsTableState?.pagination?.pageSize ?? action.payload.personalizationSettingsCategorySettingsState.tableState.pagination.pageSize
                    },
                    sorting: categorySettingsTableState?.sorting ?? action.payload.personalizationSettingsCategorySettingsState.tableState.sorting
                }
            },
            personalizationSettingsBrandRulesState: {
                ...action.payload.personalizationSettingsBrandRulesState,
                blockedBrands: {
                    ...action.payload.personalizationSettingsBrandRulesState.blockedBrands,
                    tableState: {
                        ...action.payload.personalizationSettingsBrandRulesState.blockedBrands.tableState,
                        pagination: {
                            pageIndex: 0,
                            pageSize: personalizationSettingsGlobalBlockedBrandsTableState?.pagination?.pageSize ?? action.payload.personalizationSettingsBrandRulesState.blockedBrands.tableState.pagination.pageSize
                        },
                        sorting: personalizationSettingsGlobalBlockedBrandsTableState?.sorting ?? action.payload.personalizationSettingsBrandRulesState.blockedBrands.tableState.sorting
                    }
                },
                boostedBrands: {
                    ...action.payload.personalizationSettingsBrandRulesState.boostedBrands,
                    tableState: {
                        ...action.payload.personalizationSettingsBrandRulesState.boostedBrands.tableState,
                        pagination: {
                            pageIndex: 0,
                            pageSize: personalizationSettingsBoostedBrandRulesTableState?.pagination?.pageSize ?? action.payload.personalizationSettingsBrandRulesState.boostedBrands.tableState.pagination.pageSize
                        },
                        sorting: personalizationSettingsBoostedBrandRulesTableState?.sorting ?? action.payload.personalizationSettingsBrandRulesState.boostedBrands.tableState.sorting
                    }
                }
            },
            personalizationSettingsCategoryRulesState: {
                ...action.payload.personalizationSettingsCategoryRulesState,
                tableState: {
                    ...action.payload.personalizationSettingsCategoryRulesState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: personalizationSettingsCategoryRulesTableState?.pagination?.pageSize ?? action.payload.personalizationSettingsCategoryRulesState.tableState.pagination.pageSize
                    },
                    sorting: personalizationSettingsCategoryRulesTableState?.sorting ?? action.payload.personalizationSettingsCategoryRulesState.tableState.sorting
                }
            },
            personalizationSettingsBoostRulesState: {
                ...action.payload.personalizationSettingsBoostRulesState,
                tableState: {
                    ...action.payload.personalizationSettingsBoostRulesState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: personalizationSettingsGlobalBoostedRulesTableState?.pagination?.pageSize ?? action.payload.personalizationSettingsBoostRulesState.tableState.pagination.pageSize
                    },
                    sorting: personalizationSettingsGlobalBoostedRulesTableState?.sorting ?? action.payload.personalizationSettingsBoostRulesState.tableState.sorting
                }
            },
            personalizationSettingsCrossSellProductRulesState: {
                ...action.payload.personalizationSettingsCrossSellProductRulesState,
                tableState: {
                    ...action.payload.personalizationSettingsCrossSellProductRulesState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: personalizationSettingsCrossSellProductRulesTableState?.pagination?.pageSize ?? action.payload.personalizationSettingsCrossSellProductRulesState.tableState.pagination.pageSize
                    },
                    sorting: personalizationSettingsCrossSellProductRulesTableState?.sorting ?? action.payload.personalizationSettingsCrossSellProductRulesState.tableState.sorting
                }
            },
            personalizationSettingsGlobalExclusionsState: {
                ...action.payload.personalizationSettingsGlobalExclusionsState,
                excludedRules: {
                    ...action.payload.personalizationSettingsGlobalExclusionsState.excludedRules,
                    tableState: {
                        ...action.payload.personalizationSettingsGlobalExclusionsState.excludedRules.tableState,
                        pagination: {
                            pageIndex: 0,
                            pageSize: personalizationSettingsGlobalExcludedRulesTableState?.pagination?.pageSize ?? action.payload.personalizationSettingsGlobalExclusionsState.excludedRules.tableState.pagination.pageSize
                        },
                        sorting: personalizationSettingsGlobalExcludedRulesTableState?.sorting ?? action.payload.personalizationSettingsGlobalExclusionsState.excludedRules.tableState.sorting
                    }
                },
                inactiveRules: {
                    ...action.payload.personalizationSettingsGlobalExclusionsState.inactiveRules,
                    tableState: {
                        ...action.payload.personalizationSettingsGlobalExclusionsState.inactiveRules.tableState,
                        pagination: {
                            pageIndex: 0,
                            pageSize: personalizationSettingsGlobalInactiveRulesTableState?.pagination?.pageSize ?? action.payload.personalizationSettingsGlobalExclusionsState.inactiveRules.tableState.pagination.pageSize
                        },
                        sorting: personalizationSettingsGlobalInactiveRulesTableState?.sorting ?? action.payload.personalizationSettingsGlobalExclusionsState.inactiveRules.tableState.sorting
                    }
                }
            },
            personalizationSettingsSystemStatusState: {
                ...action.payload.personalizationSettingsSystemStatusState,
                boostRulesTableState: {
                    ...action.payload.personalizationSettingsSystemStatusState.boostRulesTableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: personalizationSettingsStatusBoostRulesTableState?.pagination?.pageSize ?? action.payload.personalizationSettingsSystemStatusState.boostRulesTableState.pagination.pageSize
                    },
                    sorting: personalizationSettingsStatusBoostRulesTableState?.sorting ?? action.payload.personalizationSettingsSystemStatusState.boostRulesTableState.sorting
                },
                contextualGroupingsTableState: {
                    ...action.payload.personalizationSettingsSystemStatusState.contextualGroupingsTableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: personalizationSettingsStatusContextualGroupingsTableState?.pagination?.pageSize ?? action.payload.personalizationSettingsSystemStatusState.contextualGroupingsTableState.pagination.pageSize
                    },
                    sorting: personalizationSettingsStatusContextualGroupingsTableState?.sorting ?? action.payload.personalizationSettingsSystemStatusState.contextualGroupingsTableState.sorting
                },
                globalExclusionsTableState: {
                    ...action.payload.personalizationSettingsSystemStatusState.globalExclusionsTableState,
                    ...state.personalizationSettingsSystemStatusState.globalExclusionsTableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: personalizationSettingsStatusGlobalExclusionsTableState?.pagination?.pageSize ?? action.payload.personalizationSettingsSystemStatusState.globalExclusionsTableState.pagination.pageSize
                    },
                    sorting: personalizationSettingsStatusGlobalExclusionsTableState?.sorting ?? action.payload.personalizationSettingsSystemStatusState.globalExclusionsTableState.sorting
                },
                inactiveProductsTableState: {
                    ...action.payload.personalizationSettingsSystemStatusState.inactiveProductsTableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: personalizationSettingsStatusInactiveProductsTableState?.pagination?.pageSize ?? action.payload.personalizationSettingsSystemStatusState.inactiveProductsTableState.pagination.pageSize
                    },
                    sorting: personalizationSettingsStatusInactiveProductsTableState?.sorting ?? action.payload.personalizationSettingsSystemStatusState.inactiveProductsTableState.sorting
                },
            },
            internalIPsState: {
                ...action.payload.internalIPsState,
                tableState: {
                    ...action.payload.internalIPsState.tableState,
                    pagination: {
                        pageIndex: 0,
                        pageSize: internalIPsTableState?.pagination?.pageSize ?? action.payload.internalIPsState.tableState.pagination.pageSize
                    },
                    sorting: internalIPsTableState?.sorting ?? action.payload.internalIPsState.tableState.sorting
                }
            },
            translationState: state.translationState.fullTranslationsReady
                ? { ...state.translationState }
                : { ...action.payload.translationState }
        };
        return nextState;
    } else {
        return combinedReducer(state, action);
    }
};

export default reducer;
