import { StaticImageData } from 'next/image';
import XMLImage from '@/assets/images/xml-img.png';
import CSVImage from '@/assets/images/csv-img.png';
import JSONImage from '@/assets/images/json-img.png';
import { FeedFormatType } from '@/enums/feed-format-type';
import ShopifyImage from '@/assets/images/shopify-img.png';
import BigCommerceImage from '@/assets/images/bigcommerce-img.png';
import { SupplementalFeedType } from '@/enums/supplemental-feed-type';
import AdobeCommerceImage from '@/assets/images/adobe-commerce-img.png';
import SupplementalImage from '@/assets/images/supplemental-feed-img.png';

export type DataSourcesType = { value: FeedFormatType; path: string; img: StaticImageData; disableConnector: boolean }

export const dataSources: Array<DataSourcesType> = [
    {
        value: FeedFormatType.SHOPIFY,
        path: '/data-connectors/data-sources/shopify',
        img: ShopifyImage,
        disableConnector: false,
    },
    {
        value: FeedFormatType.BIG_COMMERCE,
        path: '/data-connectors/data-sources/big-commerce',
        img: BigCommerceImage,
        disableConnector: false,
    },
    {
        value: FeedFormatType.CSV,
        path: '/data-connectors/data-sources/csv',
        img: CSVImage,
        disableConnector: false,
    },
    {
        value: FeedFormatType.JSON,
        path: '/data-connectors/data-sources/json',
        img: JSONImage,
        disableConnector: false,
    },
    {
        value: FeedFormatType.XML,
        path: '/data-connectors/data-sources/xml',
        img: XMLImage,
        disableConnector: false,
    },
    {
        value: FeedFormatType.ADOBE_COMMERCE,
        path: '/data-connectors/data-sources/adobe-commerce',
        img: AdobeCommerceImage,
        disableConnector: false,
    },
    {
        value: FeedFormatType.SUPPLEMENTAL,
        path: '/data-connectors/data-sources/supplemental-feed',
        img: SupplementalImage,
        disableConnector: false,
    },
];

export const supplementalFeedTypes: Record<SupplementalFeedType, StaticImageData> = {
    [SupplementalFeedType.CSV]: SupplementalImage,
    [SupplementalFeedType.JSON]: SupplementalImage,
    [SupplementalFeedType.XML]: SupplementalImage,
};

export const feedFormatFeedTypes: Record<FeedFormatType, StaticImageData> = {
    [FeedFormatType.SHOPIFY]: ShopifyImage,
    [FeedFormatType.BIG_COMMERCE]: BigCommerceImage,
    [FeedFormatType.XML]: XMLImage,
    [FeedFormatType.JSON]: JSONImage,
    [FeedFormatType.CSV]: CSVImage,
    [FeedFormatType.SUPPLEMENTAL]: SupplementalImage,
    [FeedFormatType.ADOBE_COMMERCE]: AdobeCommerceImage
};

export const dataSyncIntervalOptions: { [key: string]: string } = {
    '1': 'Every hour',
    '2': 'Every 2 hours',
    '3': 'Every 3 hours',
    '4': 'Every 4 hours',
    '5': 'Every 5 hours',
    '6': 'Every 6 hours',
    '12': 'Every 12 hours',
    '18': 'Every 18 hours',
    '24': 'Every day',
    '48': 'Every 2 days',
    '72': 'Every 3 days',
    '196': 'Every 4 days',
    '120': 'Every 5 days',
    '144': 'Every 6 days',
    '168': 'Every week',
    '-1': 'Never',
};
