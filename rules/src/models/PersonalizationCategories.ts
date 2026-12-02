export interface PersonalizationCategories {
    categoryId: string;
    name: string;
    pageLink: string;
    imageLink?: string;
    displayName: string;
    numProducts: number;
    ignored?: boolean;
}
