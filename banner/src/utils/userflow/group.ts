import Userflow from 'userflow.js';
import { logUserflowDebug } from '@/utils/userflow/debug';
import { isUserflowReady, onUserflowCallFailed, onUserflowCallSucceeded } from '@/utils/userflow';

export const setGroup = (
  siteId: string,
  siteData: Record<string, string | number | Array<string>>
) => {
  if (!isUserflowReady()) return;

  try {
    logUserflowDebug('group', siteId, siteData);
    // Once Userflow.js has loaded, group() rejects on its rate limit or transport failures; left
    // unhandled, that reaches the global unhandledrejection listener. A script-load failure never
    // rejects this promise (it stays pending) - that case is handled in init.ts.
    Userflow.group(siteId, siteData)
      .then(onUserflowCallSucceeded, onUserflowCallFailed);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error setting Userflow group:', error);
  }
};
