export const superUserRoutes: Array<string> = [
  '/search-reports/overall-search-activity',
  '/support-reports/beacon-data-quality',
  '/search-optimizations/advanced-settings',
  '/search-optimizations/background-configurations',
  '/site-management/site-information',
  '/site-management/manage-features',
  '/site-management/site-user-management',
  '/site-management/copy-site',
  'user-management',
];

export const billingUserRoutes: Array<string> = [
  'user-management'
];

export const unprotectedRoutes: Array<string> = [
  '/signin',
  '/forgot-password',
  '/change-password',
  '/signup-confirm',
  '/google-verify',
  '/google-verify-failed'
];

export const skipAuthCheckRoutes: Array<string> = [
  '/data-connectors/data-sources/shopify/pre-app-installation'
];
