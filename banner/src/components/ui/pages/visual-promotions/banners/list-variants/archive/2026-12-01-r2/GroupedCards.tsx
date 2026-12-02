// PROTOTYPE: round 2 of the Banners list exploration (archived 2026-12-01, kept for comparison; see list-variants/archive/README.md).
import React, { useState } from 'react';
import { Banner } from '@/models/Banner';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import { RootState, useAppSelector, useTranslation } from '@/store';
import PreviewCard from '@/components/ui/pages/visual-promotions/banners/list-variants/PreviewCard';
import SearchField from '@/components/ui/pages/visual-promotions/banners/list-variants/SearchField';
import useEnabledToggle from '@/components/ui/pages/visual-promotions/banners/list-variants/useEnabledToggle';
import StatusGroup, { useFoldedGroups } from '@/components/ui/pages/visual-promotions/banners/list-variants/StatusGroup';
import { groupByStatus, matchesQuery } from '@/components/ui/pages/visual-promotions/banners/list-variants/filters';
import { CardGrid, ListArea, Toolbar } from '@/components/ui/pages/visual-promotions/banners/list-variants/styles/ListVariants.style';

// Round 2, direction 1, "Grouped cards" (layout: sections of cards). Status groups stacked down the page, each a
// grid of big preview cards. Ended and Disabled start folded; a search opens every group so no match is hidden.
const GroupedCards: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const t = translations.banners!;
    const { banners } = useAppSelector((state: RootState) => state.bannersState);
    const [query, setQuery] = useState('');
    const { loadingIds, toggle } = useEnabledToggle();
    const folds = useFoldedGroups();

    const groups = groupByStatus(banners.filter((b: Banner) => matchesQuery(b, query))).filter((g) => g.items.length > 0);
    const searching = query.trim() !== '';

    return (
        <ListArea data-automationtestid='list'>
            <Toolbar>
                <SearchField value={query} placeholder={t.searchPlaceholder} onChange={setQuery} />
            </Toolbar>
            {groups.length === 0
                ? <NoDataBox text={t.listNoResultsText.replace('__query__', query.trim())} />
                : groups.map(({ status, items }) => (
                    <StatusGroup
                        key={status}
                        status={status}
                        count={items.length}
                        open={searching || folds.isOpen(status)}
                        onToggle={() => folds.toggle(status)}
                    >
                        <CardGrid>
                            {items.map((banner: Banner) => (
                                <PreviewCard key={banner.id} banner={banner} loading={loadingIds.has(banner.id)} onToggle={toggle} />
                            ))}
                        </CardGrid>
                    </StatusGroup>
                ))}
        </ListArea>
    );
};

export default GroupedCards;
