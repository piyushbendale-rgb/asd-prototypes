class TableState {
    constructor(
        public pagination: {
            pageIndex: number;
            pageSize: number;
        } | null,
        public activeId: number | string | null,
        public sorting: Array<{ desc: boolean, id: string }> | null,
    ) { }
}

export default TableState;
