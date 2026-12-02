export interface SiteRecommendationTemplate {
    activeVersionId: number;
    templateName: string;
    displayLabel: string;
    snapBranch?: string;
    snapComponentType?: string;
    isGlobal: boolean;
    integrationType: string;
};

export interface SiteRecommendationTemplateParameter {
    name: string;
    type: {
        input: string;
    },
    default: {
        string: string;
    },
    label: string;
    description: string;
}
