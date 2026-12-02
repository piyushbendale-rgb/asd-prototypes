import React from 'react';
// import { useEffect } from 'react';
// import { useAppDispatch, useSelectedWebsite } from '@/store';
// import { getGeneratorSettingsAction } from '@/store/personalization-settings-generator-settings/action';
import GeneratorForm from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/GeneratorForm';

const PageContent: React.FC<{}> = () => {
    // const appDispatch = useAppDispatch();
    // const selectedWebsite = useSelectedWebsite();

    // TODO: Re-enable this tab-level fetch when Generator Settings UI is fully decoupled from startup loading.
    // useEffect(() => {
    //     if (selectedWebsite.siteId) {
    //         appDispatch(getGeneratorSettingsAction());
    //     }
    // }, [appDispatch, selectedWebsite]);

    return <GeneratorForm />;
};

export default PageContent;
