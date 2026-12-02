import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';

const Fallback = () => {
    const router = useRouter();
    useEffect(() => { router.push('/'); }, [router]);

    return (
        <PageSkeleton loading={true} type={skeletonType.TABLE_WITH_SEARCH_SKELETON}>
            <></>
        </PageSkeleton>
    );
};

export default Fallback;
