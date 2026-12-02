import React from 'react';
import { useTranslation } from '@/store';
import { BannerStatus } from '@/models/Banner';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { StatusFilterBox } from '@/components/ui/pages/visual-promotions/banners/styles/PageContent.style';

export type StatusFilterValue = 'all' | BannerStatus;

const STATUSES = [BannerStatus.LIVE, BannerStatus.SCHEDULED, BannerStatus.EXPIRED, BannerStatus.OFF, BannerStatus.DRAFT];

// Beside the search: show every banner (the default) or one status.
const StatusFilter: React.FC<
    {
        value: StatusFilterValue;
        onChange: (_value: StatusFilterValue) => void;
    }
> = (
    {
        value,
        onChange
    }
) => {
        const { translations } = useTranslation();
        const t = translations.banners!;

        return (
            <StatusFilterBox>
                <StandardSelect
                    fullWidth
                    size='small'
                    variant='outlined'
                    value={value}
                    inputProps={{ 'aria-label': t.listStatusFilterLabel }}
                    onChange={(event) => onChange(event.target.value as StatusFilterValue)}
                    data-automationtestid='banner-status-filter'
                >
                    <MenuItem value='all'>{t.listStatusFilterAll}</MenuItem>
                    {STATUSES.map((status) => (
                        <MenuItem key={status} value={status}>{t[`status-${status}`]}</MenuItem>
                    ))}
                </StandardSelect>
            </StatusFilterBox>
        );
    };

export default StatusFilter;
