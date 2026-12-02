// PROTOTYPE: shared getStaticProps for the prototype pages. Same work the console's page files do
// (translations + page state), minus withSSRInterceptors — there is no backend. Static, not
// getServerSideProps: nothing here depends on the request, so the pages are built once and served from
// the CDN (the console itself uses getServerSideProps).
import { wrapper } from '@/store';
import PageModel from '@/models/Page';
import { Navigation } from '@/models/Navigation';
import { setBreadcrumbsAction, setPageAction } from '@/store/page/action';
import { setTranslationsAction } from '@/store/translations/action';
import { getTranslations } from '@/utils/translation/getTranslations';
import { Translations } from '@/store/translations/translation-types';
import nonAdminNavigationList from '@/navlist/navigation-non-superuser.json';

type PageOptions = {
    // The page's URL path (no query); the nav uses it to highlight the active item.
    path: string;
    // Translation feature holding the page's title, header and copy.
    featureKey: string;
    // Other translation features the page reads (e.g. campaignEditor for the banner content tabs).
    extraKeys?: Array<string>;
    // Nav item to highlight when it isn't the page's own path (a sub-page such as Add New Banner).
    navPath?: string;
    // Translation keys (in featureKey) for the page's title, description, header and subheader (default: pageTitle …).
    // Leave subHeader out for a page with no line under its title.
    pageKeys?: { title: string; description: string; header: string; subHeader?: string };
    // Breadcrumbs above the header, as the console's sub-pages set them (e.g. data-sources/csv):
    // translation keys (in featureKey) for the two segments, and where the back arrow goes.
    breadcrumbs?: { segmentKeys: [string, string]; backUrl: string; hideBackButton?: boolean };
};

const defaultPageKeys = { title: 'pageTitle', description: 'pageDescription', header: 'pageHeader', subHeader: 'pageSubHeader' };

export const pageProps = ({ path, featureKey, extraKeys = [], navPath, pageKeys = defaultPageKeys, breadcrumbs }: PageOptions) =>
    wrapper.getStaticProps((store) => async (context) => {
        const { locale = 'en-US' } = context;
        const translations: Translations = await getTranslations(locale);
        const feature = translations[featureKey]!;

        store.dispatch(setTranslationsAction({
            translations: {
                application: translations.application,
                navigation: translations.navigation,
                websiteSelector: translations.websiteSelector,
                topNavigation: translations.topNavigation,
                [featureKey]: feature,
                ...Object.fromEntries(extraKeys.map((key) => [key, translations[key]])),
            },
            locale
        }));

        const page: PageModel = {
            activeMainNavigationPath: navPath ?? path,
            navigation: nonAdminNavigationList as Navigation,
            title: feature[pageKeys.title],
            description: feature[pageKeys.description],
            header: feature[pageKeys.header],
            subHeader: pageKeys.subHeader ? feature[pageKeys.subHeader] : ''
        };
        store.dispatch(setPageAction(page));
        if (breadcrumbs) {
            store.dispatch(setBreadcrumbsAction({
                state: 'ACTIVE',
                segments: breadcrumbs.segmentKeys.map((key) => feature[key]),
                backwardNavigation: { url: breadcrumbs.backUrl },
                hideBackButton: breadcrumbs.hideBackButton
            }));
        }

        return { props: {} };
    });
