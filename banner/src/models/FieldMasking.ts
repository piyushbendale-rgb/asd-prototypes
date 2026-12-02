export interface FieldMasking {
    read: {
        fields: string;
    },
    update: {
        fields: string;
        updateMask: string;
    }
}
