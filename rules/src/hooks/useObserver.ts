import debounce from 'lodash/debounce';
import { RefObject, useEffect } from 'react';

// Observes targetRef.current inside this same effect — targetRef is attached to the DOM via the
// caller's `ref` prop, so it's already set by the time this effect runs, unlike returning the
// IntersectionObserver instance itself via a ref, which only a later render would pick up.
const useObserver = <T extends Element>(targetRef: RefObject<T | null>, callback: () => void, delay = 1000) => {
    useEffect(() => {
        const target = targetRef.current;
        if (!target) return undefined;

        const debouncedCallback = debounce(callback, delay);
        const handleObserver: IntersectionObserverCallback = (entries) => {
            const entry = entries[0];
            if (entry.isIntersecting) {
                debouncedCallback();
            }
        };

        const observer = new IntersectionObserver(handleObserver, {
            root: null,
            rootMargin: '0px',
            threshold: 1.0,
        });

        observer.observe(target);

        return () => {
            observer.disconnect();
            debouncedCallback.cancel();
        };
    }, [targetRef, callback, delay]);
};

export default useObserver;
