import YotpoLogo from '@/assets/images/yotpo.png';
import CordialLogo from '@/assets/images/cordial.png';
import KlaviyoLogo from '@/assets/images/klaviyo.png';
import OmniSendLogo from '@/assets/images/omnisend.png';
import DotDigitalLogo from '@/assets/images/dotdigital.png';

export const defaultPrecision = 'all';
export const defaultBundlePrecision = 'no-fill';

export const filterRuleInitialValue = {
    'field': '',
    'operator': '',
    'operand': []
};

export const stringFieldOperators = [
    '=',
    '!=',
];

export const numericFieldOpeators = [
    '=',
    '!=',
    '>',
    '<',
    'between'
];


export const BoostSortByOptions: { [key: string]: string } = {
    '=': 'isEqual',
    '!=': 'isNotEqual',
    '': 'isSorted',
    '<': 'isLessThan',
    '>': 'isMoreThan'
};

export const BoostSortByOptionsDynamic: { [key: string]: string } = {
    '': 'isSorted',
};

export const MAX_BOOSTS_COUNT = 20;

export const Step = {
    PLACEMENT_STEP: 0,
    RECOMMENDATION_TYPE_STEP: 1,
    CUSTOM_TYPE_STEP: 2,
    TRENDING_TYPE_STEP: 3
};

export const defaultBoostConfig = {
    'rules': []
};

export const MARKETING_LOGO = {
    'Dotdigital': {
        logo: DotDigitalLogo,
    },
    'Klaviyo': {
        logo: KlaviyoLogo,
    },
    'Yotpo': {
        logo: YotpoLogo,
    },
    'Cordial': {
        logo: CordialLogo,
    },
    'Omnisend': {
        logo: OmniSendLogo
    }
};
