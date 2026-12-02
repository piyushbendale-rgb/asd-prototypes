import { AdvancedRule } from '@/models/PersonalizationSettings';

export const isSetsEmpty = (sets: AdvancedRule['sets']) => {
    if (typeof sets === 'string') {
        return true;
    } else if (Array.isArray(sets)) {
        const res = sets.some(s => {
            return isSetsEmpty((s as AdvancedRule)?.sets) ?? true;
        });
        return res;
    }
    return false;
};

export const doSort = (a: number | string, b: number | string) => {
    const numA = typeof a === 'string' && !isNaN(Number(a)) ? Number(a) : a;
    const numB = typeof b === 'string' && !isNaN(Number(b)) ? Number(b) : b;

    if (typeof numA === 'number' && typeof numB === 'number') {
        return numA - numB;
    }
    if (typeof a === 'string' && typeof b === 'string') {
        return a.toLowerCase().localeCompare(b.toLowerCase());

    }
    return 0;
};
