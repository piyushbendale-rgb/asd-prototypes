import enUSTranslations from '@/translations/en-us.json';
import enIETranslations from '@/translations/en-ie.json';

//TODO: This is temporary local translation source, this logic will be shifted into seperate AWS lambda endpoint which will provide clean & flattened translation object which app can directly consume

const allTranslations: any = {
    'en-us': enUSTranslations,
    'en-ie': enIETranslations
};

// Local module-level cache for flattened translations
const flattenedTranslationsCache: Record<string, object> = {};

//TODO: Improve below algorithm better for flattening translations nested structures
const flattenFeaturesTranslations = (features: { [key: string]: object | null }, translations: { [key: string]: object }) => {
    Object.keys(features).forEach(key => {
        if (typeof features[key] === 'object') {
            const feature = features[key] as { [key: string]: object };
            flattenFeaturesTranslations(feature, translations);
            if (!(Object.keys(feature).filter((k) => typeof feature[k] === 'object').length > 0)) {
                translations[key] = feature;
            }
            features[key] = null;
        }
    });
};

export const getFlattenedTranslations = (locale: string): any => {
    const requestedLocale = locale.toLowerCase();
    const normalizedLocale = Object.hasOwn(allTranslations, requestedLocale) ? requestedLocale : 'en-us';

    if (flattenedTranslationsCache[normalizedLocale]) {
        return flattenedTranslationsCache[normalizedLocale];
    }

    let translations = JSON.parse(JSON.stringify(allTranslations[normalizedLocale]));
    translations = translations[normalizedLocale];
    flattenFeaturesTranslations(translations.features, translations);
    delete translations.features;

    flattenedTranslationsCache[normalizedLocale] = translations;

    return translations;
};
