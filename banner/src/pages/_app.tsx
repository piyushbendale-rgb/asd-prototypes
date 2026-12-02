// PROTOTYPE: modified from management-console@01ecf895d — removed Faro, New Relic, ChurnZero,
// LaunchDarkly and unhandled-error tracking so the prototype makes no third-party calls. Adds the
// prototype tweak panel (src/prototype/tweaks) and applies saved tweaks before the first fetch.
import React from 'react';
import { wrapper } from '@/store';
import { AppProps } from 'next/app';
import '@/assets/styles/globals.css';
import { Provider } from 'react-redux';
import { inter } from '@/assets/fonts';
import RootLayout from '@/components/layouts/RootLayout';
import ErrorBoundary from '@/components/ui/application/error-boundary/Index';
import { seedPrototypeSession } from '@/prototype/session';
import TweakPanel from '@/prototype/tweaks/TweakPanel';
import { applyStoredTweaks } from '@/prototype/tweaks/tweaks';

// Must run before AuthenticatedLayout's first effect reads the cookies.
seedPrototypeSession();
applyStoredTweaks();

function MyApp({ Component, pageProps }: AppProps) {
    const { store, props } = wrapper.useWrappedStore(pageProps);

    return (
        <Provider store={store}>
            <div className={`${inter.className}`}>
                <RootLayout>
                    <ErrorBoundary>
                        <Component {...props} />
                    </ErrorBoundary>
                    <TweakPanel />
                </RootLayout>
            </div>
        </Provider>
    );
}

export default MyApp;
