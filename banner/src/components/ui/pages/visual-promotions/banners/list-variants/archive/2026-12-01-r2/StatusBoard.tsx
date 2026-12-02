// PROTOTYPE: round 2 of the Banners list exploration (archived 2026-12-01, kept for comparison; see list-variants/archive/README.md).
import React, { useState } from 'react';
import { Banner } from '@/models/Banner';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import { RootState, useAppSelector, useTranslation } from '@/store';
import PreviewCard from '@/components/ui/pages/visual-promotions/banners/list-variants/PreviewCard';
import SearchField from '@/components/ui/pages/visual-promotions/banners/list-variants/SearchField';
import useEnabledToggle from '@/components/ui/pages/visual-promotions/banners/list-variants/useEnabledToggle';
import { groupByStatus, matchesQuery } from '@/components/ui/pages/visual-promotions/banners/list-variants/filters';
import { ListArea, Toolbar } from '@/components/ui/pages/visual-promotions/banners/list-variants/styles/ListVariants.style';
import { Board, BoardColumn, BoardColumnHead, BoardEmpty } from '@/components/ui/pages/visual-promotions/banners/list-variants/styles/Round2.style';

// Round 2, direction 3, "Status board" (layout: columns side by side). Live now · Coming up · Ended · Disabled as
// four columns of big preview cards, so the whole lifecycle is visible at once and an empty column says so.
const StatusBoard: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const t = translations.banners!;
    const { banners } = useAppSelector((state: RootState) => state.bannersState);
    const [query, setQuery] = useState('');
    const { loadingIds, toggle } = useEnabledToggle();

    const visible = banners.filter((b: Banner) => matchesQuery(b, query));
    const groups = groupByStatus(visible);

    return (
        <ListArea data-automationtestid='list'>
            <Toolbar>
                <SearchField value={query} placeholder={t.searchPlaceholder} onChange={setQuery} />
            </Toolbar>
            {visible.length === 0
                ? <NoDataBox text={t.listNoResultsText.replace('__query__', query.trim())} />
                : (
                    <Board>
                        {groups.map(({ status, items }) => (
                            <BoardColumn key={status} status={status} aria-labelledby={`board-${status}`} data-automationtestid={`board-column-${status}`}>
                                <BoardColumnHead id={`board-${status}`}>
                                    <span>{t[`scheduleGroup-${status}`]}</span>
                                    <span>{items.length}</span>
                                </BoardColumnHead>
                                {items.length === 0
                                    ? <BoardEmpty>{t.boardEmptyColumn}</BoardEmpty>
                                    : items.map((banner: Banner) => (
                                        <PreviewCard key={banner.id} banner={banner} loading={loadingIds.has(banner.id)} onToggle={toggle} />
                                    ))}
                            </BoardColumn>
                        ))}
                    </Board>
                )}
        </ListArea>
    );
};

export default StatusBoard;
