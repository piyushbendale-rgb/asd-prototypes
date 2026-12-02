import React, { useEffect, useRef } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';

const ScrollToPosition: React.FC<
    {
        shouldTrigger: boolean | number
    }
> = (
    {
        shouldTrigger = false,
        ...props
    }
) => {
        const containerRef = useRef<HTMLDivElement>(null);

        useEffect(() => {
            if (shouldTrigger && containerRef?.current) {
                containerRef.current?.scrollIntoView({ behavior: 'smooth' });
            }
        }, [shouldTrigger, containerRef]);

        return <Box ref={containerRef} {...props} />;
    };

export default ScrollToPosition;
