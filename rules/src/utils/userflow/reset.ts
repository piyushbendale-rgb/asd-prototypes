import Userflow from 'userflow.js';
import { isUserflowReady } from '@/utils/userflow';
import { logUserflowDebug } from '@/utils/userflow/debug';

export const resetUserflow = async () => {
    if (!isUserflowReady()) return;

    try {
        logUserflowDebug('track', 'userflow_reset_session', {}, { userOnly: true });
        await Userflow.track('userflow_reset_session', {}, { userOnly: true });
        logUserflowDebug('reset');
        await Userflow.reset();
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Error resetting Userflow:', error);
    }
};
