import { FieldSortsDirectionType } from '@/enums/field-sorts-type';

export class FieldSorts {
    constructor(
        public fieldId: number,
        public order: number,
        public direction: FieldSortsDirectionType,
        public label: string,
        public id?: number, 
    ) { }
}
