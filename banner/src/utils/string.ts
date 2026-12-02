export const convertSlugtoCamelCase = (str: string) => str.replace(/-./g, match => match.charAt(1).toUpperCase());

export const slugify = (text: string, delimiter: string = '-'): string => {
    return text
        // Convert to lowercase
        .toLowerCase()
        // Remove special characters
        .replace(/[^\p{Ll}\p{N} -]/gu, '')
        // Replace spaces and consecutive dashes with a single dash
        .replace(/\s+/g, '-')
        .replace(/-+/g, delimiter);
};

export const capitalizeString = (str: string) => {
    const firstLetter = str.charAt(0).toUpperCase();
    const restOfString = str.slice(1).toLowerCase();
    return firstLetter + restOfString;
};

const htmlEntityMap: Record<string, string> = {
    '&quot;': '"',
    '&#34;': '"',
    '&#x22;': '"',
    '&apos;': '\'',
    '&#39;': '\'',
    '&#x27;': '\'',
    '&amp;': '&',
    '&#38;': '&',
    '&#x26;': '&',
    '&lt;': '<',
    '&#60;': '<',
    '&#x3c;': '<',
    '&gt;': '>',
    '&#62;': '>',
    '&#x3e;': '>',
    '&nbsp;': ' ',
    '&#160;': ' ',
};

export const decodeHtmlEntities = (value: string | null | undefined): string =>
    (value ?? '').replace(/&(?:#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match) => {
        const lower = match.toLowerCase();
        if (lower in htmlEntityMap) {
            return htmlEntityMap[lower];
        }

        const numeric = lower.match(/^&#(?:x([0-9a-f]+)|(\d+));$/);
        return numeric ? String.fromCharCode(parseInt(numeric[1] ?? numeric[2], numeric[1] ? 16 : 10)) : match;
    });
