import { getCookie } from '@/utils/cookie';
import { buildNewRelicAttributes } from '@/utils/newrelic/attributes';
import { setNewRelicCustomAttributes, setNewRelicUserId } from '@/utils/newrelic/init';

// No personal data: these ride on every event the agent sends, and `userId` identifies the user.
export type NewRelicBaseContext = {
  userId?: string;
  orgLevelRoles?: string[];
  siteLevelRoles?: string[];
  siteId?: string;
  siteDomainName?: string;
  websiteId?: string;
  cookieSiteId?: string;
};

let baseContext: NewRelicBaseContext = {
  cookieSiteId: getCookie('siteId') ?? '',
};

export const setNewRelicBaseContext = (ctx: NewRelicBaseContext | null) => {
  if (ctx === null) {
    baseContext = {};
    setNewRelicUserId(null);
    return;
  }

  baseContext = { ...baseContext, ...ctx };
  setNewRelicCustomAttributes(buildNewRelicAttributes(baseContext, {}));

  if (ctx.userId) setNewRelicUserId(ctx.userId);
};

export const getNewRelicBaseContext = () => baseContext;
