export interface NavigationItem {
    name: string,
    path?: string,
    icon: string,
    description?: string,
    target?: string,
    showLinkIcon?: boolean,
    disableMenu?: boolean,
    isAdminOnly?: boolean,
    searchConfiguration?: string,
    searchConfigurationEnableValue?: string,
    featurePermissions?: string,
    showMarketingIcon?: boolean,
    // PROTOTYPE: something shown at the end of the leaf, rendered by nav/LeafAdornment.tsx.
    adornment?: 'personalizationRuleCount' | 'personalizationUpdateStatus'
}

export interface NavigationSection {
    name: string,
    path: string;
    type: 'section',
    children: Array<NavigationItem>
}

export interface Navigation {
    [key: string]: {
        name: string;
        icon: string;
        path?: string;
        target?: string;
        children?: Array<NavigationSection>;
        disableMenu?: boolean;
        tooltip?: boolean;
        featurePermissions?: string;
        showMarketingIcon?: boolean;
    }
}

