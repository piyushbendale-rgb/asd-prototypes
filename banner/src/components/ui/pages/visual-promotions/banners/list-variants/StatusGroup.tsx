import React, { useState } from 'react';
import { useTranslation } from '@/store';
import { BannerStatus } from '@/models/Banner';
import Icons from '@/components/ui/common/elements/Icons';
import { GroupHeading, GroupSection } from '@/components/ui/pages/visual-promotions/banners/list-variants/styles/Round2.style';

// Ended and Disabled start folded: they're for reference, and big previews make them long.
const FOLDED_BY_DEFAULT: Array<BannerStatus> = [BannerStatus.EXPIRED, BannerStatus.OFF, BannerStatus.DRAFT];

export const useFoldedGroups = () => {
    const [folded, setFolded] = useState<Set<BannerStatus>>(new Set(FOLDED_BY_DEFAULT));
    const toggle = (status: BannerStatus) => setFolded((current) => {
        const next = new Set(current);
        if (next.has(status)) next.delete(status); else next.add(status);
        return next;
    });
    return { isOpen: (status: BannerStatus) => !folded.has(status), toggle };
};

// A status group: a heading button (name + count) that folds the banners below it.
const StatusGroup: React.FC<
    {
        status: BannerStatus;
        count: number;
        open: boolean;
        onToggle: () => void;
        children: React.ReactNode;
    }
> = (
    {
        status,
        count,
        open,
        onToggle,
        children
    }
) => {
        const { translations } = useTranslation();
        const t = translations.banners!;
        const name = t[`scheduleGroup-${status}`];
        const regionId = `banner-group-${status}`;

        return (
            <GroupSection status={status}>
                <h2>
                    <GroupHeading
                        type='button'
                        aria-expanded={open}
                        aria-controls={regionId}
                        onClick={onToggle}
                        data-automationtestid={`banner-group-${status}`}
                    >
                        {open ? <Icons.ExpandMore /> : <Icons.ChevronRight />}
                        <span>{name}</span>
                        <span>{count}</span>
                    </GroupHeading>
                </h2>
                {open && <div id={regionId}>{children}</div>}
            </GroupSection>
        );
    };

export default StatusGroup;
