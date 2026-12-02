import React from 'react';
// import { useEffect } from 'react';
// import { useAppDispatch, useSelectedWebsite } from '@/store';
// import { getExcludedRulesAction } from '@/store/personalization-settings-global-exclusions/action';
import ExcludedRulesList from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ExcludedRules/ExcludedRulesList';

const PageContent: React.FC<{}> = () => {
    // const selectedWebsite = useSelectedWebsite();
    // const appDispatch = useAppDispatch();

    // TODO: Re-enable this tab-level fetch when Global Exclusions UI is fully decoupled from startup loading.
    // useEffect(() => {
    //     if (selectedWebsite.siteId) {
    //         appDispatch(getExcludedRulesAction());
    //     }
    // }, [appDispatch, selectedWebsite]);

    return <ExcludedRulesList />;
};

export default PageContent;
