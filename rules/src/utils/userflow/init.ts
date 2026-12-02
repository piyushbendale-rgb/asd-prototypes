import Userflow from 'userflow.js';
import { pushExceptionLog } from '@/utils/faro';
import { logUserflowDebug } from '@/utils/userflow/debug';
import { pushNewRelicExceptionLog } from '@/utils/newrelic';

let userflowInitialized = false;
let userflowUnavailable = false;
// True from the first rate-limit rejection until the next successful call, so one burst of
// rejections is reported once instead of once per rejected call.
let userflowRateLimited = false;

export const onUserflowCallSucceeded = () => {
  userflowRateLimited = false;
};

export const onUserflowCallFailed = (error: unknown) => {
  if (!(error instanceof Error) || error.name !== 'UserflowError' || userflowRateLimited) return;
  userflowRateLimited = true;

  const context = {
    category: 'USERFLOW_RATE_LIMITED',
    message: error.message,
    stack: error.stack,
  };
  pushExceptionLog(error, context);
  pushNewRelicExceptionLog(error, context);
};

export const initUserflow = (
  userId: number,
  userData: Record<string, string | number> = {}
) => {
  if (typeof window === 'undefined' || userflowInitialized) return;

  try {
    logUserflowDebug('init');
    // Userflow.js queues init/identify/track/group calls until its script loads, and each stub
    // fires its own Userflow.load() internally without awaiting it - so a load failure never
    // reaches the promise those stubs return to us (see node_modules/userflow.js/src/userflow.ts).
    // Calling load() ourselves gets us the one real reference to that promise, so we can catch its
    // rejection at the source instead of guessing at it later from an unhandledrejection event.
    Userflow.load()
      .catch((error: Error) => {
        userflowUnavailable = true;
        logUserflowDebug('load_failed', error.message);

        const context = {
          category: 'USERFLOW_LOAD_FAILED',
          message: error.message,
          stack: error.stack,
        };
        pushExceptionLog(error, context);
        pushNewRelicExceptionLog(error, context);
      });
    Userflow.init(process.env.NEXT_PUBLIC_USERFLOW_SDK_KEY as string);
    logUserflowDebug('identify', userId.toString(), userData);
    Userflow.identify(userId.toString(), userData)
      .catch(() => {
        /* load failure is already handled above; other rejections are not actionable here */
      });
    userflowInitialized = true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error initializing Userflow:', error);
  }
};

export const isUserflowReady = () =>
  typeof window !== 'undefined'
  && userflowInitialized
  && !userflowUnavailable;
