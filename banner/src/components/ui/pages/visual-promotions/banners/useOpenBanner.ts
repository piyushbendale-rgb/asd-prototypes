// Opens a banner from the list: the name, Edit, Preview and Add New Banner all go through here.
// Add New Banner and Edit open their own pages; Preview stays a dialog over the list.
import { useRouter } from 'next/router';
import { Banner } from '@/models/Banner';
import { useAppDispatch } from '@/store';
import { setCurrentBanner } from '@/store/banners/slice';
import { setFormAction } from '@/store/banners/action';

export type OpenBannerMode = 'edit' | 'create' | 'preview';

const useOpenBanner = () => {
    const router = useRouter();
    const appDispatch = useAppDispatch();

    return (banner: Banner | null, mode: OpenBannerMode = 'edit') => {
        if (mode === 'create' || !banner) {
            router.push('/visual-promotions/banners/new');
            return;
        }
        if (mode === 'preview') {
            appDispatch(setCurrentBanner(banner));
            appDispatch(setFormAction({ type: 'OPEN_PREVIEW' }));
            return;
        }
        router.push({ pathname: '/visual-promotions/banners/edit', query: { id: banner.id } });
    };
};

export default useOpenBanner;
