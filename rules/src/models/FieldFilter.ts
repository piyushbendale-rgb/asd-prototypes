export interface FieldFilter {
    fieldId: number,
    type: string,
    order: number,
    class: string,
    config: { [key: string]: string | number | boolean | string[] | number[] | boolean[] } | null,
    id?: number,
};
