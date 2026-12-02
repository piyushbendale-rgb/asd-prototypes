import { useEffect, useRef, DependencyList } from 'react';

const useUrlParamHandler = <T = unknown>(
    {
        param,
        deps = [],
        onMatch,
    }: {
        param: string;
        deps?: T[];
        onMatch: (_value: string) => void;
    }
): void => {
    const hasRun = useRef(false);

    useEffect(() => {
        if (deps) {
            if (deps?.length === 0) return;
            // Else continue without return
        };

        // Prevent re-running if the handler has already executed in the current state.
        if (hasRun.current) {
            return;
        }

        // Get the value of the parameter from the current URL search string.
        const value = new URLSearchParams(window.location.search).get(param);

        // If the parameter is not present, do nothing.
        if (!value) {
            return;
        }

        // Execute the handler function with the parameter's value.
        onMatch(value);

        // Mark as run to prevent future execution unless dependencies change.
        hasRun.current = true;

        // The dependency array includes the parameter name and the external dependencies.
        // The effect re-runs when 'param' changes or any item in 'deps' changes.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [param, onMatch, ...deps] as DependencyList);
};

export default useUrlParamHandler;
