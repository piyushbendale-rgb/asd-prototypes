import { useEffect } from 'react';
import { useAppDispatch } from '@/store';
import { setIsTabVisibleAction } from '@/store/app-config/action';

export const useVisibilityChange = (): void => {
    const appDispatch = useAppDispatch();

    useEffect(() => {
        const handleVisibilityChange = () => {
            appDispatch(setIsTabVisibleAction(document.visibilityState === 'visible'));
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        handleVisibilityChange();

        return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
    }, [appDispatch]);
};
