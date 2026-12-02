const isLocalStorageAvailable = typeof window !== 'undefined' && window.localStorage;

export const getLocalStorageItem = (key: string): string | number | boolean | Object | Array<any> | null => {
    if (!isLocalStorageAvailable) return null;

    try {
        const serializedItem = localStorage.getItem(key);
        if (serializedItem === null) {
            return null;
        }
        return JSON.parse(serializedItem);
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error(`Error retrieving localStorage item ${key}:`, error);
        return null;
    }
};

export const setLocalStorageItem = (key: string, value: string | number | boolean | Object | Array<any>): void => {
    if (!isLocalStorageAvailable) return;

    try {
        const serializedItem = JSON.stringify(value);
        localStorage.setItem(key, serializedItem);
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error(`Error setting localStorage item ${key}:`, error);
    }
};

export const removeLocalStorageItem = (key: string): void => {
    if (!isLocalStorageAvailable) return;

    try {
        localStorage.removeItem(key);
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error(`Error removing localStorage item ${key}:`, error);
    }
};

export const clearLocalStorageItems = (): void => {
    if (!isLocalStorageAvailable) return;

    try {
        localStorage.clear();
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Error clearing localStorage items:', error);
    }
};
