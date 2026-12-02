export const fieldFilterType: { [key: string]: string } = {
    input: 'input',
    output: 'output',
};

export const fieldFilterClassConfig: { [key: string]: string } = {
    Replace: JSON.stringify({ 'type': 'regex', 'search': ['([^ ]+).*'], 'replace': ['$1'] }, null, 2),
};
