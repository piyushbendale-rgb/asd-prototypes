import theme from '@/components/theme';
import { Field } from '@/models/Field';
import { PaletteColor, PaletteOptions } from '@/components/theme/types';

export const slug = (text: string, delimiter: string = '-'): string => {
    return text
        // Convert to lowercase
        .toLowerCase()
        // Remove special characters
        .replace(/[^a-z0-9 -]/g, '')
        // Replace spaces and consecutive dashes with a single dash
        .replace(/\s+/g, '-')
        .replace(/-+/g, delimiter);
};

export function isValidUrl(text: string): boolean {
    try {
        text = text.toLowerCase();
        new URL(text);

        // Check if URL used one of the allowed protocols
        const allowedProtocols = ['https://', 'http://'];
        if (allowedProtocols.find(p => text.startsWith(p)) === undefined) {
            return false;
        }

        return true;
    } catch (_) {
        return false;
    }
}

export function classNameWhen(expression: boolean, trueClass: string = '', falseClass: string = '', prepend: string = ''): string {
    return ((prepend || '') + ' ' + (expression ? (trueClass || '') : (falseClass || ''))).trim();
}

export function classNameWhenTrue(expression: boolean, trueClass: string = '', prepend: string = ''): string {
    return classNameWhen(expression, trueClass, '', prepend);
}

export function getOrdinalIndicator(number: number): string {
    const j = number % 10,
        k = number % 100;
    if (j === 1 && k !== 11) {
        return number + 'st';
    }
    if (j === 2 && k !== 12) {
        return number + 'nd';
    }
    if (j === 3 && k !== 13) {
        return number + 'rd';
    }
    return number + 'th';
}

export function resolveBoolean(str: string | boolean | number): boolean {

    if (typeof str === 'boolean') {
        return str;
    }

    if (typeof str === 'number') {
        return str === 1;
    }

    switch ((str as string).toLowerCase().trim()) {
        case 'true':
        case 'yes':
        case '1':
            return true;
        case 'false':
        case 'no':
        case '0':
        case null:
            return false;
        default:
            return Boolean(str);
    }
}

export function isValidColor(color: string) {
    const patterns = [
        // Hex (3, 4, 6, 8 digits)
        /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/,
        // RGB & RGBA
        /^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/,
        /^rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*(?:0|1|0?\.\d+)\s*\)$/,
        // HSL & HSLA
        /^hsl\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*\)$/,
        /^hsla\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*,\s*(?:0|1|0?\.\d+)\s*\)$/,
        // Named colors (basic CSS named colors, extendable)
        /^(aqua|black|blue|fuchsia|gray|green|lime|maroon|navy|olive|purple|red|silver|teal|white|yellow)$/i
    ];

    return patterns.some(pattern => pattern.test(color));
}

export const noop = () => { };

export const themeColor = (color: keyof PaletteOptions, variant?: keyof PaletteColor) => {
    variant = variant ?? 'main';

    let hoverVariant: keyof PaletteColor = 'main';

    switch (variant) {
        case 'main':
            hoverVariant = 'light';
            break;
        case 'light':
            hoverVariant = 'dark';
            break;
        case 'light2':
            hoverVariant = 'dark2';
            break;
        case 'light3':
            hoverVariant = 'dark3';
            break;
        case 'light4':
            hoverVariant = 'dark4';
            break;
        case 'light5':
            hoverVariant = 'dark4';
            break;
        case 'dark':
            hoverVariant = 'light';
            break;
        case 'dark2':
            hoverVariant = 'light2';
            break;
        case 'dark3':
            hoverVariant = 'light3';
            break;
        case 'dark4':
            hoverVariant = 'light4';
            break;
        case 'accent':
            hoverVariant = 'dark';
            break;
        case 'accent2':
            hoverVariant = 'dark';
            break;
        case 'accent3':
            hoverVariant = 'light';
            break;
        case 'accent4':
            hoverVariant = 'light';
            break;
        case 'contrastText':
            hoverVariant = 'light';
            break;
        case 'darkContrastText':
            hoverVariant = 'light';
            break;
    }

    const textColor = variant.startsWith('dark') ? 'contrastText' : 'darkContrastText';
    return {
        color: theme.palette[color][textColor],
        backgroundColor: theme.palette[color][variant],
        '&:hover': {
            backgroundColor: theme.palette[color][hoverVariant]
        }
    };
};

export const scrollToTop = (top = 0, behaviour: ScrollBehavior = 'smooth') => {
    window.scrollTo({
        top: top,
        left: 0,
        behavior: behaviour
    });
};

export const getVideoEmbedLink = (url: string): string => {
    let embedUrl = '';

    // Youtube embed: https://www.youtube.com/embed/Sw7NL10tu4c
    if (url.match(/youtu\.be|youtube\.com/)) {
        let matches = url.match(/v=([^?&=]+)/); // normal URL
        if (matches && matches.length > 1) {
            embedUrl = 'https://www.youtube.com/embed/' + matches[1];
        }
        matches = url.match(/youtu\.be\/([^?#]+)/); // short URL for sharing
        if (matches && matches.length > 1) {
            embedUrl = 'https://www.youtube.com/embed/' + matches[1];
        }
    }

    // Vimeo embed: https://player.vimeo.com/video/2
    if (url.match(/vimeo\.com/)) {
        const matches = url.match(/vimeo\.com\/([0-9]+)/);
        if (matches && matches.length > 1) {
            embedUrl = 'https://player.vimeo.com/video/' + matches[1];
        }
    }

    return embedUrl;
};

type FieldTypeMapping = Record<string, string>;

export const prepareFieldTypeMapping = (
    fields: Field[],
    baseFields: FieldTypeMapping
): FieldTypeMapping => {

    const utilizedFields = fields
        .filter(
            (field) =>
                field.searchable ||
                field.displayed ||
                field.faceted ||
                field.comparable ||
                field.sorted ||
                field.highlighted
        )
        .sort((a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name));

    const fieldTypeMapping: FieldTypeMapping = { ...baseFields }; // Start with base fields

    utilizedFields.forEach(field => {
        const fieldName = `u_${field.name}`; // Prefix with "u_"
        const type = field.type;

        // Determine field type
        switch (type) {
            case 'float':
            case 'integer':
            case 'html':
            case 'boolean':
                fieldTypeMapping[fieldName] = type;
                break;
            case 'code':
                fieldTypeMapping[fieldName] = 'ngram';
                break;
            case 'string':
            default:
                fieldTypeMapping[fieldName] = 'text';
                break;
        }
    });

    return fieldTypeMapping;
};

export const generateColors = (usedColors: Set<string>) => {
    const variationColors = ['#5A6A73', '#7CB342', '#1C71BF', '#7B1FA2', '#F06292'];

    // Find the first available color that is NOT in usedColors
    const availableColor = variationColors.find(color => !usedColors.has(color));

    return availableColor || variationColors[0];
};

// used when neither the domain specific nor the shared default batch delay is configured
const FALLBACK_BATCH_DELAY_MS = 250;

/* Resolves the artifical lag applied before a list is re-read after a batch write.
   A domain specific override only wins when it is set and not below the shared default,
   so raising NEXT_PUBLIC_DEFAULT_BATCH_DELAY_MS lifts every domain with it.
   TODO: To be evaluated later for GET call need and artifical lag for batch calls
*/
export const resolveBatchDelayMs = (domainDelayMs?: string): number => {
    const configuredDefault = Number(process.env.NEXT_PUBLIC_DEFAULT_BATCH_DELAY_MS);
    const defaultDelay = Number.isFinite(configuredDefault) && configuredDefault > 0
        ? configuredDefault
        : FALLBACK_BATCH_DELAY_MS;

    const domainDelay = Number(domainDelayMs);
    if (!Number.isFinite(domainDelay) || domainDelay < defaultDelay) return defaultDelay;
    return domainDelay;
};

/* A utility function that creates a cancelable delay using Promise and AbortSignal.
   It resolves after `ms` milliseconds unless the provided AbortSignal is triggered, in which case it rejects early.
*/
export const delayWithSignal = (ms: number, signal?: AbortSignal): Promise<void> => {
    return new Promise((resolve, _reject) => {
        const timeout = setTimeout(resolve, ms);

        // If an AbortSignal is provided, listen for the 'abort' event
        if (signal) {
            signal.addEventListener('abort', () => {
                // When aborted:
                // 1. Clear the timeout so it doesn’t fire later
                clearTimeout(timeout);
                // 2. Reject the promise to stop awaiting the delay
            });
        }
    });
};

/**
 * Converts a value into a boolean.
 * Supports: "true"/"false", "1"/"0", numbers, booleans.
 * Any other string returns false by default.
 */
export function toBoolean(value: unknown): boolean {
    if (typeof value === 'boolean') return value;

    if (typeof value === 'number') return value !== 0;

    if (typeof value === 'string') {
        const v = value.trim().toLowerCase();
        if (v === 'true' || v === '1') return true;
        if (v === 'false' || v === '0') return false;
        return false; // default for unrecognized strings
    }

    return Boolean(value); // fallback (null/undefined => false, objects => true)
}

export const isValidJSON = (str: string): boolean => {
    try {
        const parsed = JSON.parse(str);
        // Optional: make sure parsed is an object or array, not just a string/number
        return typeof parsed === 'object' && parsed !== null;
    } catch (e) {
        return false;
    }
};
