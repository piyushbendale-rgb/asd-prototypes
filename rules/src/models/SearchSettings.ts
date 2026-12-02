import { SearchSettingsDefaultViewType, SearchSettingsNavigationLayoutType, SearchSettingsDocTypeType, SearchSettingsDisplayItemSettingsModeType } from '@/enums/search-settings';

class SearchSettings {
    constructor(
        public title: string = '',
        public resultsPerPage: number = 1,
        public defaultView: SearchSettingsDefaultViewType = SearchSettingsDefaultViewType.GRID,
        public enableAutocomplete: boolean = true,
        public enableMobile: boolean = true,
        public navigationLayout: SearchSettingsNavigationLayoutType = SearchSettingsNavigationLayoutType.LEFT,
        public docType: SearchSettingsDocTypeType = SearchSettingsDocTypeType.XHTML11,
        public displayItemSettingsMode: SearchSettingsDisplayItemSettingsModeType = SearchSettingsDisplayItemSettingsModeType.BASIC,
        public canonicalUrl: string = '',
        public relevanceLabel: string = '',
    ) { }
}

export default SearchSettings;
