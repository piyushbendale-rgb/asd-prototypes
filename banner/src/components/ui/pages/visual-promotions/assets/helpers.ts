import { Asset } from '@/models/Asset';
import { Translations } from '@/store/translations/translation-types';

export const MAX_ASSET_NAME_LENGTH = 60;

export const usedInLabel = (count: number, translations: Partial<Translations>) => {
    if (count === 0) return translations.assets!.listUsedInNone;
    if (count === 1) return translations.assets!.listUsedInOne;
    return translations.assets!.listUsedInMany.replace('__count__', String(count));
};

// Search matches the asset's name or a banner that uses it.
export const matchesQuery = (asset: Asset, query: string) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return asset.name.toLowerCase().includes(q) || asset.usedIn.some((b) => b.name.toLowerCase().includes(q));
};
