import { getCookie } from '@/utils/cookie';

// Deliberately carries no personally identifiable fields: this context is attached to
// every log, metric and error, and `userId` is enough to identify the acting user.
export type FaroBaseContext = {
  userId?: string;
  orgLevelRoles?: string[];
  siteLevelRoles?: string[];
  siteId?: string;
  siteDomainName?: string;
  websiteId?: string;
  cookieSiteId?: string;
};

let baseContext: FaroBaseContext = {
  cookieSiteId: getCookie('siteId') ?? '',
};

export const setFaroBaseContext = (ctx: FaroBaseContext | null) => {
  if (ctx === null) baseContext = {};
  baseContext = { ...baseContext, ...ctx };
};

export const getFaroBaseContext = () => baseContext;
