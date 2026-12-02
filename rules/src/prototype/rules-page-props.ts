// PROTOTYPE: shared getStaticProps for the Recommendation Rules pages. Same work the console's
// page files do (translations + page state), minus withSSRInterceptors — there is no backend.
// Static, not getServerSideProps: nothing here depends on the request, so the pages are built once
// and served from the CDN, and Next can prefetch them (the console itself uses getServerSideProps).
import { wrapper } from '@/store';
import PageModel from '@/models/Page';
import { Navigation } from '@/models/Navigation';
import { setPageAction } from '@/store/page/action';
import { setTranslationsAction } from '@/store/translations/action';
import { getTranslations } from '@/utils/translation/getTranslations';
import { Translations } from '@/store/translations/translation-types';
import nonAdminNavigationList from '@/navlist/navigation-non-superuser.json';

type Params = Record<string, string | string[] | undefined>;

type RulesPageOptions = {
    // The page's URL path (no query); the nav uses it to highlight the active item.
    path: string | ((params: Params) => string);
    // Translation feature holding the page's title, header and copy.
    featureKey: string;
    // Other translation features the page reads (e.g. the rules home's rule names).
    extraKeys?: Array<string>;
    // A page-specific browser title, worked out from the translations and the URL.
    titleOf?: (translations: Translations, params: Params) => string | undefined;
};

export const rulesPageProps = ({ path, featureKey, extraKeys = [], titleOf }: RulesPageOptions) =>
    wrapper.getStaticProps((store) => async (context) => {
        const { locale = 'en-US', params = {} } = context;
        const translations: Translations = await getTranslations(locale);
        const feature = translations[featureKey]!;

        store.dispatch(setTranslationsAction({
            translations: {
                application: translations.application,
                navigation: translations.navigation,
                websiteSelector: translations.websiteSelector,
                topNavigation: translations.topNavigation,
                personalizationSettings: translations.personalizationSettings,
                [featureKey]: feature,
                ...Object.fromEntries(extraKeys.map((key) => [key, translations[key]])),
            },
            locale
        }));

        const page: PageModel = {
            activeMainNavigationPath: typeof path === 'function' ? path(params) : path,
            navigation: nonAdminNavigationList as Navigation,
            title: titleOf?.(translations, params) ?? feature.pageTitle,
            description: feature.pageDescription,
            header: feature.pageHeader,
            subHeader: feature.pageSubHeader
        };
        store.dispatch(setPageAction(page));

        return { props: {} };
    });
