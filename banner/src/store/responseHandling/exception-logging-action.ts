import { pushExceptionLog } from '@/utils/faro';
import { pushNewRelicExceptionLog } from '@/utils/newrelic';

export const logApplicationExceptionAction = (error: unknown) => {
    if (!(error instanceof Error) || error.name === 'AxiosError') return;

    const exceptionContext = { category: 'APPLICATION_EXCEPTIONS', message: error.message };

    pushExceptionLog(error, exceptionContext);
    pushNewRelicExceptionLog(error, exceptionContext);
};
