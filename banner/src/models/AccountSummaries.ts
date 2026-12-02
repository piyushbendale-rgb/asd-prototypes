export class PropertySummary {
    constructor(
        public DisplayName: string,
        public Property: string,
        public PropertyType: string,
        public Parent: string
    ) { }
}

export class AccountSummaries {
    constructor(
        public Account: string,
        public DisplayName: string,
        public Name: string,
        public PropertySummaries: PropertySummary[]
    ) { }
}

export class Audience {
    constructor(
        public Name: string,
    ) { }
}
