import { UrlObject } from 'url';
import isEqual from 'lodash/isEqual';
import { useRouter } from 'next/router';
import { useFormikContext } from 'formik';
import { useCallback, useEffect, useRef, useState } from 'react';

const FormEditedTracker: React.FC<
    {
        formEdited: (_isChangeTracked: boolean) => void;
        onAttemptNavigate?: (_url: string | UrlObject) => void;
        isWarned?: boolean;
        enableHandleFormEdited?: boolean;
    }
> = (
    {
        formEdited,
        isWarned,
        onAttemptNavigate,
        enableHandleFormEdited = true
    }
) => {
        const router = useRouter();
        const [isEdited, setIsEdited] = useState(false);
        const lastHistory = useRef<History['state']>(null);
        const isPopState = useRef(false);
        const { dirty, initialValues, values } = useFormikContext();

        const revertTheChangeRouterJustMade = useCallback(() => {
            const state = lastHistory.current;
            if (state !== null && history.state !== null && state.idx !== history.state.idx) {
                const delta = lastHistory.current.idx < history.state.idx ? -1 : 1;
                history.go(delta);
            }
        }, []);

        const killRouterEvent = useCallback(() => {
            router.events.emit('routeChangeError');
            revertTheChangeRouterJustMade();
            throw 'Abort route change due to unsaved changes in form.';
        }, [revertTheChangeRouterJustMade, router]);

        useEffect(() => {
            const storeLastHistoryState = () => {
                lastHistory.current = window.history.state;
            };
            router.events.on('routeChangeComplete', storeLastHistoryState);
            return () => {
                router.events.off('routeChangeComplete', storeLastHistoryState);
            };
        }, [router]);

        useEffect(() => {
            const routeChangeStart = (url: string | UrlObject, { shallow }: { shallow: boolean }) => {
                // Allow navigation if shallow routing is there
                if (isPopState.current) {
                    isPopState.current = false;
                    return;
                }
                if (shallow) return;
                if (router.asPath !== url && isEdited && !isWarned) {
                    onAttemptNavigate?.(url);
                    killRouterEvent();
                }
            };

            const beforeUnload = (e: BeforeUnloadEvent) => {
                if (isEdited && !isWarned) {
                    e.preventDefault();
                    e.returnValue = '';
                }
                return null;
            };

            const onPopState = (_e: PopStateEvent) => {
                if (isEdited && !isWarned) {
                    const confirmationMessage = 'You have unsaved changes. Do you really want to leave?';
                    // eslint-disable-next-line no-alert
                    const leave = window.confirm(confirmationMessage);
                    if (!leave) {
                        // Re-push trap state to block navigation
                        history.pushState({ pageTrap: true }, '', lastHistory.current.url);
                        return;
                    }

                    const targetUrl = window.location.pathname;
                    router.replace(targetUrl, undefined, { shallow: false });
                }
            };

            lastHistory.current = window.history.state;
            router.events.on('routeChangeStart', routeChangeStart);
            window.addEventListener('beforeunload', beforeUnload);
            window.addEventListener('popstate', onPopState);
            router.beforePopState(() => {
                if (isEdited && !isWarned) {
                    isPopState.current = true;
                    return false;
                }
                return true;
            });

            return () => {
                router.events.off('routeChangeStart', routeChangeStart);
                window.removeEventListener('beforeunload', beforeUnload);
                window.removeEventListener('popstate', onPopState);
            };
        }, [isEdited, isWarned, killRouterEvent, router, onAttemptNavigate]);

        useEffect(() => {
            if (!enableHandleFormEdited) return;

            const hasUnsavedChanges = dirty && !isEqual(initialValues, values);
            setIsEdited(hasUnsavedChanges);
            formEdited(hasUnsavedChanges);
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [dirty, values, initialValues, enableHandleFormEdited]);

        return null;
    };

export default FormEditedTracker;
