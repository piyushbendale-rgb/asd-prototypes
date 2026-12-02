export type PriorityType = {
    key: string;
    value: string;
};

export type PriorityTypesResponse = {
    defaultValue: string;
    message: string;
    messageCode: string;
    values: Array<PriorityType>;
};
