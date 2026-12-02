export interface AdobeCommerceEtlStore {
    name: string,
    code: string,
    theme_id: number,
    images: {
        [code: string]: {
            type: string,
            width: number,
            height: number
        },
    }
}
