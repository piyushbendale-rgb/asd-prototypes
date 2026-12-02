
export interface Mappings {
    core: Core;
};

export interface Core {
    uid: string;
    name: string;
    sku: string;
    msrp: number;
    price: number;
    thumbnailImageUrl: string;
    url: string;
    rating: string;
    brand: string;
    imageUrl: string;
};

export interface Personalization {
    categoryIds: string[];
    categoryNames: string[];
    childSkus: string[];
};

export interface Attributes {
    body_html: string;
    collection_handle: string[];
    collection_id: string[];
    collection_name: string[];
    ga_unique_purchases: number;
    handle: string;
    mfield_okendo_starratingsnippet: string;
    ss_available: number;
    ss_id: string;
    ss_image: string;
    ss_image_hover: string;
    ss_instock_pct: number;
    ss_review_average: number;
    ss_review_count: number;
    ss_tags: string[];
    tags: string[];
    tags_gender: string[];
    tags_sale: string;
    title: string;
    variant_barcode: string[];
    variant_sku: string[];
};

export interface Stats {
    totalActions: number;
    totalViews: number;
    itemId: string;
    filterIDs: string[];
};

export interface Category {
    id: string;
    name: string;
};

export interface PersonalizationProductDetails {
    mappings: Mappings;
    personalization: Personalization;
    attributes: Attributes;
    stats: Stats;
    categories: Category[];
    exclusions?: string;
    boosts?: string[];
}
