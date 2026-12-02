export const SupplementalFeedConfig: { [key: string]: string } = {
    CSV: JSON.stringify({ 'url': 'http://feeds.yourstorewizards.com/3641/data/searchspring.csv', 'core_uid': 'item_id', 'id': 'id', 'multi_value': false, 'multi_value_delimiter': '|', 'newFields': ['categories'], 'type': 'CSV' }, null, 2),
};

export const externalFieldFilterType: { [key: string]: string } = {
    input: 'input',
    output: 'output',
};
