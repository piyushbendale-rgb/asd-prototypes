// Search and sort shared by the list directions that aren't a table (the table brings its own).
import { Banner, BannerStatus } from '@/models/Banner';
import { getBannerStatus } from '@/components/ui/pages/visual-promotions/banners/helpers';

export const STATUS_ORDER: Array<BannerStatus> = [BannerStatus.LIVE, BannerStatus.SCHEDULED, BannerStatus.EXPIRED, BannerStatus.OFF, BannerStatus.DRAFT];

export type SortKey = 'updated' | 'name' | 'usage';

export { matchesQuery } from '@/components/ui/pages/visual-promotions/banners/helpers';

export const sortBanners = (banners: Array<Banner>, sort: SortKey) => [...banners].sort((a, b) => {
    if (sort === 'name') return a.name.localeCompare(b.name);
    if (sort === 'usage') return b.campaigns.length - a.campaigns.length || a.name.localeCompare(b.name);
    return b.updatedAt.localeCompare(a.updatedAt);
});

export const countByStatus = (banners: Array<Banner>) => {
    const counts = { [BannerStatus.LIVE]: 0, [BannerStatus.SCHEDULED]: 0, [BannerStatus.EXPIRED]: 0, [BannerStatus.OFF]: 0, [BannerStatus.DRAFT]: 0 };
    banners.forEach((banner) => { counts[getBannerStatus(banner)] += 1; });
    return counts;
};

// Within a status group: what's ending or starting soonest first.
const GROUP_SORT: Record<BannerStatus, (_a: Banner, _b: Banner) => number> = {
    [BannerStatus.LIVE]: (a, b) => (a.endAt ?? '9999').localeCompare(b.endAt ?? '9999') || a.name.localeCompare(b.name),
    [BannerStatus.SCHEDULED]: (a, b) => (a.startAt ?? '').localeCompare(b.startAt ?? ''),
    [BannerStatus.EXPIRED]: (a, b) => (b.endAt ?? '').localeCompare(a.endAt ?? ''),
    [BannerStatus.OFF]: (a, b) => a.name.localeCompare(b.name),
    [BannerStatus.DRAFT]: (a, b) => b.updatedAt.localeCompare(a.updatedAt),
};

// Banners in status order (Live now, Coming up, Ended, Disabled), each group sorted. Empty groups are kept so a
// board can show its column; lists drop them with .filter((g) => g.items.length).
export const groupByStatus = (banners: Array<Banner>) => STATUS_ORDER.map((status) => ({
    status,
    items: banners.filter((b) => getBannerStatus(b) === status).sort(GROUP_SORT[status]),
}));
