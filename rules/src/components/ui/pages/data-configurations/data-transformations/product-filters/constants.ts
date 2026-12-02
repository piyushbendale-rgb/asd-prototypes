export const productFilterType: { [key: string]: string } = {
    input: 'input',
    output: 'output',
};
//TODO: Need to support class name enums for below code
export const UNIQUE_PRODUCT_FILTER_CLASSES: string[] = [
    'BeaconBoosts',
    //future unique filters go here
];

export const productFilterClassConfig: { [key: string]: string } = {
    AttachBazaarVoiceRatings: JSON.stringify({ 'productIdField': 'id', 'apiHost': 'http://api.bazaarvoice.com', 'apiKey': 'put_the_customers_api_key_here', 'delimiter': '|' }, null, 2),
    BeaconBoosts: JSON.stringify({ 'id': 'sku', 'core_uid': 'sku' }, null, 2),
    AttachPowerReviewsRatings: JSON.stringify({ 'id': '12144', 'key': '06d2d61b9bf23df28e2c', 'productIdField': 'mfn_num' }, null, 2),
    AttachShopperApprovedRatings: JSON.stringify({ 'siteid': '', 'token': '', 'productIdField': 'id' }, null, 2),
    AttachYotpoRatings: JSON.stringify({ 'client_id': 'sVZhduHPwLzt06hnTQWZvXE1VmVJOunbrIoSMATm', 'client_secret': 'iYW0RvVFBZkbsp1ktYBUAEI536gFPg4eFadogDvE', 'productIdField': 'entity_id' }, null, 2),
    Exclude: JSON.stringify({ 'fields': { 'search_exclude': 't' } }, null, 2),
    Hierarchy: JSON.stringify({ 'inputFieldName': 'ss_hierarchy', 'outputFieldName': 'cardtype_hierarchy', 'categorySeparator': '/', 'separator': '|', 'outputSeparator': '/' }, null, 2),
    ExtractAttributes: JSON.stringify({ 'inputFieldName': 'hierarchy', 'fieldList': 'candy_types,flavors,party_themes,colors,brands,price', 'separator': ',', 'regex': '([^,:]+):([^,:]+)' }, null, 2),
    ExtractField: JSON.stringify({ 'inputFieldName': 'name', 'separator': ',', 'outputFieldName': 'ss_sku', 'regex': '#HZ[0-9A-z]+#' }, null, 2),
    MergeFields: JSON.stringify({ 'fields': ['category_level_1_id', 'category_level_2_id', 'category_level_3_id'], 'outputFieldName': 'all_category_ids' }, null, 2),
    NameValueFields: JSON.stringify({ 'nameField': 'attributename_1', 'valueField': 'attributevalue_1', 'newFields': ['Finish', 'Number of Lights', 'Light Bulb', 'Glass', 'Size'] }, null, 2),
    ExtractMeasurements: JSON.stringify({ 'inputFieldName': 'name', 'outputFieldName': 'measurements' }, null, 2),
    ProductType: JSON.stringify({ 'sourceField': 'name', 'brandField': 'brand' }, null, 2),
    SolrCompatibility: JSON.stringify({ 'targetFields': ['field1', 'field2'] }, null, 2),
    TagCleanup: JSON.stringify({ 'inputFieldName': 'tags', 'outputFieldName': 'ss_tags' }, null, 2),
    Script: JSON.stringify({ 'documentBinding': 'doc', 'outputBinding': 'index', 'newFields': [], 'script': 'if (doc.someExistingField == null) return;\n' }),
    DaysSince: JSON.stringify({ 'inputFieldName': 'published_at', 'outputFieldName': 'ss_days_since_published', 'format': 'yyyy-MM-dd\'T\'HH:mm:ssXXX' }, null, 2)
};
