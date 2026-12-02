// PROTOTYPE: new model for the asset library (Merchandising > Visual Promotions > Assets): images, videos and
// HTML snippets saved once and reused in banners. A banner copies an asset's content into its own and keeps the
// asset's id (BannerContent.assetId), so the library can say where each asset is used.

export type AssetType = 'image' | 'video' | 'html';

export const ASSET_TYPES: Array<AssetType> = ['image', 'video', 'html'];

export type AssetUsage = {
    id: number;
    name: string;
};

export type Asset = {
    id: number;
    name: string;
    type: AssetType;
    // Image or video link; empty for HTML.
    src: string;
    // Only for HTML.
    html: string;
    // Only for images: what a screen reader says.
    alt: string;
    // Banners whose desktop or mobile content uses this asset. Worked out by the backend.
    usedIn: Array<AssetUsage>;
    createdAt: string;
    updatedAt: string;
};

export type SaveAsset = Omit<Asset, 'id' | 'usedIn' | 'createdAt' | 'updatedAt'>;
