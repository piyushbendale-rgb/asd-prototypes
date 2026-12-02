import { pushExceptionLog } from '@/utils/faro';
import { pushNewRelicExceptionLog } from '@/utils/newrelic';
import { trackUserFlowEvent } from '@/utils/userflow';
import Custom500Page from '@/components/ui/pages/500/Index';
import React, { Component, ErrorInfo, ReactNode } from 'react';
import ErrorBoundaryLayout from '@/components/layouts/ErrorBoundaryLayout';

type Props = {
    children: ReactNode;
}

type State = {
    hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        // Define a state variable to track whether is an error or not
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(): State {
        // Update state so the next render will show the fallback UI
        return { hasError: true };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
        // eslint-disable-next-line no-console
        console.error('Error caught by ErrorBoundary:', error, errorInfo);

        trackUserFlowEvent(
            'exception_error_boundary',
            {
                errorMessage: error.message,
                componentStack: errorInfo.componentStack?.slice(0, 5000)
            }
        );

        const errorBoundaryContext = {
            category: 'EXCEPTION_ERROR_BOUNDARY',
            message: `Error caught by ErrorBoundary: ${error.message}`,
            componentStack: errorInfo.componentStack?.slice(0, 5000)
        };

        pushExceptionLog(error, errorBoundaryContext);
        pushNewRelicExceptionLog(error, errorBoundaryContext);
    }

    render() {
        // Check if the error is thrown
        if (this.state.hasError) {
            // You can render any custom fallback UI
            return (
                <ErrorBoundaryLayout
                    title='500 | Internal server error'
                    description='Page for something went wrong / Internal server error'
                >
                    <Custom500Page />
                </ErrorBoundaryLayout>
            );
        }
        // Return children components in case of no error
        return this.props.children;
    }
}

export default ErrorBoundary;
