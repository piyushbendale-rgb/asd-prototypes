import { HardSort } from '@/models/HardSort';

export const newBoostInitialValue: HardSort = {
    field: '',
    operator: '',
    operand: [],
    direction: ''
};

export const BoostSortByOptions:
    {
        [key: string]: string;
    }
    = {
    '=': 'isEqual',
    '!=': 'isNotEqual',
    '': 'isSorted',
    '<': 'isLessThan',
    '>': 'isMoreThan'
};
