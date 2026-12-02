import React from 'react';
import { Banner } from '@/models/Banner';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Switch from '@/components/ui/common/elements/input/Switch';
import MenuAction from '@/components/ui/pages/visual-promotions/banners/MenuAction';
import useOpenBanner from '@/components/ui/pages/visual-promotions/banners/useOpenBanner';
import UsedIn from '@/components/ui/pages/visual-promotions/banners/list-variants/UsedIn';
import BannerMedia from '@/components/ui/pages/visual-promotions/banners/list-variants/BannerMedia';
import { formatSchedule, getBannerStatus } from '@/components/ui/pages/visual-promotions/banners/helpers';
import { StatusText } from '@/components/ui/pages/visual-promotions/banners/styles/BannersList.style';
import { Card, CardBody, CardFooter, CardMeta, CardTitleRow, MediaButton, NameButton } from '@/components/ui/pages/visual-promotions/banners/list-variants/styles/ListVariants.style';

// One banner as a big preview card: artwork, name + row menu, status · dates, then usage and the Enabled switch.
// No placement chips (round 2 dropped "Fits"). The status is left out where the group already says it.
const PreviewCard: React.FC<
    {
        banner: Banner;
        showStatus?: boolean;
        loading: boolean;
        onToggle: (_banner: Banner, _enabled: boolean) => void;
    }
> = (
    {
        banner,
        showStatus = false,
        loading,
        onToggle
    }
) => {
        const { translations } = useTranslation();
        const t = translations.banners!;
        const { tableState } = useAppSelector((state: RootState) => state.bannersState);
        const openBanner = useOpenBanner();
        const status = getBannerStatus(banner);

        return (
            <Card active={tableState.activeId === banner.id} data-automationtestid='banner-card'>
                {/* Mouse shortcut to Edit; the name below is the keyboard path. */}
                <MediaButton type='button' tabIndex={-1} aria-hidden='true' onClick={() => openBanner(banner)}>
                    <BannerMedia banner={banner} />
                </MediaButton>
                <CardBody>
                    <CardTitleRow>
                        <NameButton type='button' title={banner.name} onClick={() => openBanner(banner)} data-automationtestid='banner-name'>
                            {banner.name}
                        </NameButton>
                        <MenuAction bannerId={banner.id} />
                    </CardTitleRow>
                    <CardMeta>
                        {showStatus && <><StatusText status={status}>{t[`status-${status}`]}</StatusText><span aria-hidden='true'>·</span></>}
                        <span>{formatSchedule(banner, translations)}</span>
                    </CardMeta>
                </CardBody>
                <CardFooter>
                    <UsedIn banner={banner} />
                    <Switch
                        checked={banner.enabled}
                        label={banner.enabled ? t.listEnabledLabel : t.listDisabledLabel}
                        onChange={(event) => onToggle(banner, event.target.checked)}
                        disabled={loading}
                        isLoading={loading}
                        data-automationtestid='banner-enabled-switch'
                    />
                </CardFooter>
            </Card>
        );
    };

export default PreviewCard;
