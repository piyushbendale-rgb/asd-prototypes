import { StaticImageData } from 'next/image';
// import YotpoImage from '@/assets/images/yotpo.png';
import KlaviyoImage from '@/assets/images/klaviyo.png';
import AttentiveImage from '@/assets/images/attentive.png';
import DotDigitalImage from '@/assets/images/dotdigital.png';
import GoogleAnalyticsImage from '@/assets/images/google-analytics.png';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';

export type ExternalConnectorsType = { value: ExternalConnectorTypes; path: string; icon: StaticImageData; }

//TODO: Enable Yotpo back once integrations are done
export const externalConnectors: Array<ExternalConnectorsType> = [
    {
        value: ExternalConnectorTypes.GOOGLE_ANALYTICS,
        path: '/data-connectors/external-authorizations/google-analytics',
        icon: GoogleAnalyticsImage,
    },
    // {
    //     value: ExternalConnectorTypes.YOTPO,
    //     path: '/data-connectors/external-authorizations/yotpo',
    //     icon: YotpoImage,
    // },
    {
        value: ExternalConnectorTypes.KLAVIYO,
        path: '/data-connectors/external-authorizations/klaviyo',
        icon: KlaviyoImage,
    },
    {
        value: ExternalConnectorTypes.DOTDIGITAL,
        path: '/data-connectors/external-authorizations/dot-digital',
        icon: DotDigitalImage,
    },
    {
        value: ExternalConnectorTypes.ATTENTIVE,
        path: '/data-connectors/external-authorizations/attentive',
        icon: AttentiveImage,
    },
];
