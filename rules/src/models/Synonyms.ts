export class Synonyms {
    constructor(
        public terms: string[],
        public type: string,
        public enabled: boolean,
        public alternateTerms?: string[],
        public id?: number,
    ) { }
}
