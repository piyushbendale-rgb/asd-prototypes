export class SpellCorrectionBlocklist {
    constructor(
        public term: string,
        public enabled: boolean,
        public id?: number,
    ) { }
}
