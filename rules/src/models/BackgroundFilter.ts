export class FilterField {
    constructor(
        public fieldId: number,
        public fieldValues: Array<string>,
        public id?: number
    ) { }
}

export class BackgroundFilter {
    constructor(
        public term: string,
        public filterFields: Array<FilterField>,
        public removeTermFromSearch: boolean,
        public id?: number
    ) { }
}
