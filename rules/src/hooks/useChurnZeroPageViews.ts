import { useRouter } from 'next/router';
import startCase from 'lodash/startCase';
import { useEffect, useRef } from 'react';
import { RootState, useAppDispatch, useAppSelector } from '@/store';
import { trackChurnZeroEventAction } from '@/store/churn-zero/action';

// Path segments that are record identifiers (numeric ids, UUIDs, 24-char hex
// object ids). Dropped so the event name stays stable across records.
const DYNAMIC_SEGMENT = /^(\d+|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[0-9a-f]{24})$/i;

// Encodes the current pathname into the event name itself, e.g.
//   /visual-merchandising/campaigns -> Page View Visual Merchandising Campaigns
//   /                               -> Page View
const buildPageViewEventName = (pathname: string): string => {
    const segments = pathname
        .split('/')
        .filter(Boolean)
        .filter((segment) => !DYNAMIC_SEGMENT.test(segment))
        .map((segment) => startCase(segment))
        .filter(Boolean);

    return ['Page View', ...segments].join(' ');
};

// Sends a `Page View <Path Words>` event to ChurnZero on the initial load and
// after every client-side route change. Gated on `isChurnZeroInitialized`:
// nothing fires until ChurnZero is initialized, and the landing page view is
// emitted as soon as init completes (init happens after websites load, which is
// later than this hook's first mount).
export const useChurnZeroPageViews = () => {
    const router = useRouter();
    const appDispatch = useAppDispatch();
    const isChurnZeroInitialized = useAppSelector((state: RootState) => state.churnZeroState.isChurnZeroInitialized);
    // Last pathname reported to ChurnZero, used to collapse the repeat triggers
    // described in `trackPageView`. The ref is per-mount, and `AuthenticatedLayout`
    // (this hook's only caller) remounts on every navigation, so it always starts
    // empty for a genuine page change.
    const lastTrackedPathRef = useRef<string | null>(null);

    useEffect(() => {
        if (!isChurnZeroInitialized) return;

        const trackPageView = () => {
            const { pathname } = window.location;
            if (lastTrackedPathRef.current === pathname) return;

            lastTrackedPathRef.current = pathname;
            appDispatch(trackChurnZeroEventAction(buildPageViewEventName(pathname)));
        };

        // Fire for the page the user is on once ChurnZero is initialized (covers
        // the landing page), then for each subsequent client-side navigation.
        trackPageView();

        router.events.on('routeChangeComplete', trackPageView);
        return () => {
            router.events.off('routeChangeComplete', trackPageView);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [appDispatch, router.events, isChurnZeroInitialized]);
};
