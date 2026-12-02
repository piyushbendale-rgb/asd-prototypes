import { useEffect } from 'react';
import { getUrlSearchParams } from '@/utils/url';
import Box from '@/components/ui/common/elements/layout/Box';
import AppShell from '@/components/ui/common/appshell/Index';
import ACMiniLogo from '@/assets/images/logos/ac-mini-logo.svg';
import Link from '@/components/ui/common/elements/navigation/Link';
import Toolbar from '@/components/ui/pages/search-preview/toolbar/Index';
import CssBaseLine from '@/components/ui/common/elements/utils/CssBaseLine';
import { initializeSearchPreviewAction } from '@/store/search-preview/action';
import PageContent from '@/components/ui/pages/search-preview/page-content/Index';
import FacetDrawer from '@/components/ui/pages/search-preview/facet-drawer/Index';
import { useAppDispatch, useTranslation, useFeaturePermissions, useSearchConfigurations, useSelectedWebsite } from '@/store';

const SearchPreview = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { featurePermissions, isLoading: isFeaturePermissionsLoading } = useFeaturePermissions();
    const { searchConfigurations, isLoading: isSearchConfigurationsLoading } = useSearchConfigurations();

    useEffect(() => {
        const handlePopState = () => {
            if (!isFeaturePermissionsLoading && !isSearchConfigurationsLoading) {
                appDispatch(initializeSearchPreviewAction(getUrlSearchParams()));
            }
        };
        handlePopState();
        window.addEventListener('popstate', handlePopState);

        return () => window.removeEventListener('popstate', handlePopState);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [appDispatch, featurePermissions, searchConfigurations]);

    return (
        <Box>
            <CssBaseLine />
            <AppShell
                title={translations.searchPreview!.editorTitle}
                subtitle={selectedWebsite?.name ?? ''}
                topLeftIcon={<Link href='#'><ACMiniLogo /></Link>}
            >
                <Toolbar />
                <PageContent />
            </AppShell>
            <FacetDrawer />
        </Box>
    );
};

export default SearchPreview;
