export const ruleInitialValue = {
    'type': 'rule',
    'field': '',
    'relationalOperator': '',
    'values': []
};

export const nullValue = 'null';
export const notNullValue = 'notNull';

export const PropertyType = {
    STRING: 'string',
    INTEGER: 'integer',
    DECIMAL: 'decimal',
    BOOLEAN: 'boolean',
    CHECKBOX: 'checkbox',
    TOGGLE: 'toggle',
    ARRAY: 'array',
    COLOR: 'color',
    URL: 'url',
};

export const stringFieldOperators = [
    '=',
    '!=',
    nullValue,
    notNullValue,
    'contains',
    'notContains',
    'startsWith',
    'endsWith',
];

export const numericFieldOpeators = [
    '=',
    '!=',
    nullValue,
    notNullValue,
    '>',
    '>=',
    '<',
    '<=',
];

export const MAX_BADGES = 30;
