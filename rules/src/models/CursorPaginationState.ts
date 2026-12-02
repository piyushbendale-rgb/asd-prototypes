class CursorPaginationState {
    constructor(
        public pageSize: number,
        public nextPageToken: string | null,
    ) { }
}

export default CursorPaginationState;
