import { pushStructuredLog } from '@/utils/faro/logger';

export const pushEventLog = (eventName: string, context?: Record<string, unknown>) => {
  pushStructuredLog(`[EVENT] ${eventName}`, 'INFO', 'EVENT', { eventName, ...context });
};
