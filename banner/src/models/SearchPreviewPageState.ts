class SearchPreviewPageState {
    constructor(
        public experimentalSorting: string,
        public productCardSettings: {
            view: string;
            baseImageUrl: string;
        },
        public selectedFields: Record<string, { [key: string]: string }>,
        public productFeatures: Record<string, { isChecked: boolean, isVisible: boolean }>,
        public previewRequestPayload: { [parameter: string]: { key: string, value: string }[] | string }

    ) { }
}

export default SearchPreviewPageState;
