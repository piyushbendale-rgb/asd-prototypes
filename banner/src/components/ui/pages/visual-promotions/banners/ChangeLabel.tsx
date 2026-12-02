import React from 'react';
import { useTranslation } from '@/store';
import { BannerStatsMetric, BannerStatsTotals } from '@/models/Banner';
import Icons from '@/components/ui/common/elements/Icons';
import { metricChange } from '@/components/ui/pages/visual-promotions/banners/helpers';
import { ChangeText } from '@/components/ui/pages/visual-promotions/banners/styles/Performance.style';

// The change in one metric from the previous period: an up or down arrow and the size of the change ("▲ 48%"), "No
// change", or "New" when there was nothing before to compare with. For CTR it's the change in the rate itself.
// The arrow is decorative; screen readers get "Up 48%" / "Down 10%".
const ChangeLabel: React.FC<{ current: BannerStatsTotals; previous: BannerStatsTotals; metric: BannerStatsMetric }> = (
    { current, previous, metric }
) => {
    const { translations } = useTranslation();
    const t = translations.banners!;
    const change = metricChange(current, previous, metric);

    if (!change) return <ChangeText direction='new'>{t.listTrendNew}</ChangeText>;
    if (change.change === 0) return <ChangeText direction='flat'>{t.listTrendFlat}</ChangeText>;

    const up = change.change > 0;
    const size = `${Math.abs(change.change)}%`;
    return (
        <ChangeText
            direction={up ? 'up' : 'down'}
            aria-label={(up ? t.listTrendUp : t.listTrendDown).replace('__change__', size)}
        >
            {up ? <Icons.ArrowDropUp aria-hidden /> : <Icons.ArrowDropDown aria-hidden />}
            {size}
        </ChangeText>
    );
};

export default ChangeLabel;
