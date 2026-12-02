// TODO: Convert below function into polyfill for object later.
export const isEmpty = (object: Object) => !object || Object.keys(object).length === 0;

export const safeStringify = (value: any) => {
    try {
        if (typeof value === 'string') return value;
        return JSON.stringify(value);
    } catch {
        return String(value);
    }
};
