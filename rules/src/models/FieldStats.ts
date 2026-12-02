class UniqueValues {
    constructor(
        public value: string,
        public recordCount: number
    ) { }
}

export class FieldStats {
    constructor(
        public field: string,
        public uniqueValues: Array<UniqueValues>
    ) { }
}
