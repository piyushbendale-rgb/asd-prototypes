// The list's Enabled switch (from BannersList), shared by the list directions: saves the banner with the new
// enabled value and tracks which banners are saving so their switch shows the spinner.
import { useState } from 'react';
import { Banner } from '@/models/Banner';
import { useAppDispatch, useTranslation } from '@/store';
import { updateBannerAction } from '@/store/banners/action';

const useEnabledToggle = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const t = translations.banners!;
    const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set());

    const toggle = async (banner: Banner, enabled: boolean) => {
        const { id, createdAt: _createdAt, updatedAt: _updatedAt, ...rest } = banner;
        setLoadingIds((ids) => new Set(ids).add(id));
        try {
            await appDispatch(updateBannerAction(id, { ...rest, enabled }, enabled ? t.enabledSnackbarSuccessLabel : t.disabledSnackbarSuccessLabel));
        } catch {
            // The error snackbar is already shown by handleErrorAction.
        } finally {
            setLoadingIds((ids) => {
                const next = new Set(ids);
                next.delete(id);
                return next;
            });
        }
    };

    return { loadingIds, toggle };
};

export default useEnabledToggle;
