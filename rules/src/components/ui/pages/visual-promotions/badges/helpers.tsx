import { notNullValue, nullValue } from '@/components/ui/pages/visual-promotions/badges/constants';

export const isValidUrl = (text: string): boolean => {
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
};


export const needsValue = (operator: string) => {
    return ![nullValue, notNullValue].includes(operator);
};
