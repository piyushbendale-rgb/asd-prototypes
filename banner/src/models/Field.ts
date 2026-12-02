import FieldFacetWidgetType from '@/enums/field-facet-widget-type';
import FieldFacetMultipleChoice from '@/enums/field-facet-multiple-choice';

class FacetRanges {
    constructor(
        public value: string,
        public displayValue: string,
    ) { }
};

export class Field {
    constructor(
        public key: string,
        public name: string,
        public displayName: string,
        public type: string,
        public missing: boolean,
        public searchable: boolean,
        public faceted: boolean,
        public comparable: boolean,
        public sorted: boolean,
        public highlighted: boolean,
        public order: number | null,
        public facetLimit: number | null,
        public facetMultipleChoice: FieldFacetMultipleChoice | null,
        public facetWidgetType: FieldFacetWidgetType | null,
        public facetSort: string,
        public displayed: boolean,
        public multiValued: boolean,
        public multiValuedDelimiter: string | null,
        public feedId: number,
        public facetCollapsed: boolean,
        public facetSortSpecifics: string | null,
        public hierarchyDelimiter: string,
        public facetSliderFormat: string | null,
        public facetRanges: FacetRanges[],
        public variantField: boolean,
        public displayInRecs: boolean,
        public recsFilter: boolean,
        public sensitive: boolean,
        public id?: number,
        public fieldSource?: string,
    ) { }
};
