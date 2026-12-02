import React from 'react';
import { useTranslation } from '@/store';
import { Banner } from '@/models/Banner';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { usedInLabel } from '@/components/ui/pages/visual-promotions/banners/helpers';
import { UsedInList, UsedInText } from '@/components/ui/pages/visual-promotions/banners/styles/BannersList.style';

// "3 campaigns" with the campaigns in a tooltip, as the table's Used In cell.
const UsedIn: React.FC<{ banner: Banner }> = ({ banner }) => {
    const { translations } = useTranslation();
    const t = translations.banners!;
    const { campaigns } = banner;
    const label = usedInLabel(campaigns.length, translations);

    if (campaigns.length === 0) return <UsedInText muted>{label}</UsedInText>;
    return (
        <Tooltip
            placement='top'
            title={
                <>
                    {t.listUsedInTooltipTitle}
                    <UsedInList>
                        {campaigns.map((campaign) => (
                            <li key={`${campaign.id}-${campaign.placement}`}>{campaign.title} · {t[`placement-${campaign.placement}`]}</li>
                        ))}
                    </UsedInList>
                </>
            }
        >
            <UsedInText tabIndex={0} data-automationtestid='banner-used-in'>{label}</UsedInText>
        </Tooltip>
    );
};

export default UsedIn;
