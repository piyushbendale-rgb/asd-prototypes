export interface ProductFilter {
    type: string,
    order: number,
    class: string,
    config: { [key: string]: string | number | boolean | string[] | number[] | boolean[] },
    enabled: boolean,
    id?: number,
};
