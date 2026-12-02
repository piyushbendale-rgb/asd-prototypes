import React, { useMemo } from 'react';
import { SkeletonListItems } from '@/components/ui/common/loader/page-skeleton/styles/SkeletonList.style';

const skeletonCount = 10;

const SkeletonList = () => {
    const skeletons = useMemo(() => Array.from({ length: skeletonCount }, (_, index) => index), []);

    return (
        <>
            {skeletons.map((i) => (
                <SkeletonListItems key={i} />
            ))}
        </>
    );
};

export default SkeletonList;
