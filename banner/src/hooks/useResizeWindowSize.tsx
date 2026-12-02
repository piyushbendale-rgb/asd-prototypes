import { useState, useEffect, RefObject } from 'react';

type WindowSize = {
    width: number;
    height: number;
}

function useResizeWindowSize(containerRef?: RefObject<HTMLDivElement | null>) {
    // Initialize state with undefined width/height so server and client renders match
    // This avoids hydration issues
    const [windowSize, setWindowSize] = useState<WindowSize>({
        width: 0,
        height: 0,
    });

    const [containerSize, setContainerSize] = useState<WindowSize>({
        width: 0,
        height: 0,
    });

    useEffect(() => {
        function handleResize() {
            // Set window width/height to state
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
            if (containerRef?.current) {
                if (containerRef?.current?.clientWidth)
                    setContainerSize({
                        width: containerRef?.current?.clientWidth,
                        height: containerRef?.current?.clientHeight,
                    });
            }
        }

        window.addEventListener('resize', handleResize);

        // Call handler right away so state gets updated with initial window size
        handleResize();

        // Remove event listener on cleanup
        return () => window.removeEventListener('resize', handleResize);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // Empty array ensures that effect runs only on mount and unmount

    return { windowSize, containerSize };
}

export default useResizeWindowSize;
