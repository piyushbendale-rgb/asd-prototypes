export class QueryReplacement {
    constructor(
        public terms: string[],
        public replacement: string,
        public enabled: boolean,
        public id?: number,
    ) { }
}
