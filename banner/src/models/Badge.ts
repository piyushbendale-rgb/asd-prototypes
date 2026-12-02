/** Badge Types */
export interface Badge {
    id: number;
    name: string;
    labelType: string;
    labelValue: string;
    tag: string;
    priority: number;
    templateId: number;
    properties: Record<string, string>;
    location: string;
    rules: Rules;
    enabled: boolean;
    updatedAt?: string;
}

export interface Rules {
    type: string;
    logicalOperator: string;
    rules: Rule[];
}

export interface Rule {
    type: string;
    field: string;
    relationalOperator: string;
    values: string[];
}


/** Config Types */

export interface Location {
    left: LocationAttribute[];
    right: LocationAttribute[];
    callout: LocationAttribute[];
}

export interface LocationAttribute {
    tag: string;
    name: string;
}
export interface FormattedLocationType {
    label: string,
    value: string,
    key: string
};

export interface Template {
    id: number;
    global: boolean;
    tag: string;
    name: string;
    description: string;
    snapComponent: string;
    hasLabel: boolean;
    labelValidations: any[];
    labelConfig: { enabled: boolean };
    locations: string[];
    properties: TemplateProperties[];
}

export interface FormattedTemplate {
    id: number;
    global: boolean;
    tag: string;
    name: string;
    description: string;
    snapComponent: string;
    hasLabel: boolean;
    labelValidations: any[];
    labelConfig: { enabled: boolean };
    locations: FormattedLocationType[];
    properties: TemplateProperties[];
}

export interface TemplateProperties {
    name: string
    type: string
    options: any[]
    label: string
    description: string
    defaultValue: string
    validations: any[]
}
