export const flattenArrays = <T extends {
    [key: string]: any;
}>(obj: T): T => {
    const result = {} as T;
    for (const key in obj) {
        if (Array.isArray(obj[key])) {
            result[key] = obj[key].join(', ');
        } else if (typeof obj[key] === 'object' && obj[key] !== null) {
            result[key] = flattenArrays(obj[key]);
        } else {
            result[key] = obj[key];
        }
    }
    return result;
};

export const sortByKey = <T extends
    {
        [key: string]: any;
    }>(
        array: T[],
        key: string
    ): T[] => {
    return array.sort((a, b) => {
        const aVal = a[key];
        const bVal = b[key];

        // Ensure the values are strings
        if (typeof aVal !== 'string' || typeof bVal !== 'string') {
            throw new Error('Values must be strings');
        }

        // Check if a value starts with a number
        const startsWithNumber = (val: string): boolean => /^\d/.test(val);

        // Extract the numeric part if it starts with a number
        const extractNumber = (val: string): number | null => {
            const match = val.match(/^\d+/);
            return match ? parseInt(match[0], 10) : null;
        };

        // Determine the type of each value
        const aStartsWithNumber = startsWithNumber(aVal);
        const bStartsWithNumber = startsWithNumber(bVal);

        if (aStartsWithNumber && bStartsWithNumber) {
            const aNumber = extractNumber(aVal);
            const bNumber = extractNumber(bVal);
            if (aNumber !== null && bNumber !== null) {
                return aNumber - bNumber; // Sort numerically
            }
        }

        if (aStartsWithNumber && !bStartsWithNumber) {
            return -1; // Numbers (or numbers at the beginning) come first
        }

        if (!aStartsWithNumber && bStartsWithNumber) {
            return 1; // Numbers (or numbers at the beginning) come first
        }

        if (aStartsWithNumber && bStartsWithNumber) {
            return aVal.localeCompare(bVal); // Sort alphabetically if numbers are mixed
        }

        if (!aStartsWithNumber && !bStartsWithNumber) {
            if (/^[A-Z]/.test(aVal) && /^[A-Z]/.test(bVal)) {
                return aVal.localeCompare(bVal); // Sort capitalized words alphabetically
            }

            if (/^[A-Z]/.test(aVal) && !/^[A-Z]/.test(bVal)) {
                return -1; // Capitalized words come second
            }

            if (!/^[A-Z]/.test(aVal) && /^[A-Z]/.test(bVal)) {
                return 1; // Capitalized words come second
            }

            // Remaining words are sorted alphabetically
            return aVal.localeCompare(bVal);
        }

        return 0; // Default return if none of the conditions matched
    });
};
