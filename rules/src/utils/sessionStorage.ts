const isSessionStorageAvailable = typeof window !== 'undefined' && window.sessionStorage;

export const getSessionStorageItem = (key: string): string | number | boolean | Object | Array<any> | null => {
    if (!isSessionStorageAvailable) return null;

    try {
        const serializedItem = sessionStorage.getItem(key);
        if (serializedItem === null) {
            return null;
        }
        return JSON.parse(serializedItem);
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error(`Error retrieving sessionStorage item ${key}:`, error);
        return null;
    }
};

export const setSessionStorageItem = (key: string, value: string | number | boolean | Object | Array<any>): void => {
    if (!isSessionStorageAvailable) return;

    try {
        const serializedItem = JSON.stringify(value);
        sessionStorage.setItem(key, serializedItem);
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error(`Error setting sessionStorage item ${key}:`, error);
    }
};

export const removeSessionStorageItem = (key: string): void => {
    if (!isSessionStorageAvailable) return;

    try {
        sessionStorage.removeItem(key);
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error(`Error removing sessionStorage item ${key}:`, error);
    }
};

export const clearSessionStorageItems = (): void => {
    if (!isSessionStorageAvailable) return;

    try {
        sessionStorage.clear();
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Error clearing session items:', error);
    }
};
