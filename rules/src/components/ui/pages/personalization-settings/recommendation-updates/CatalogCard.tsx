// PROTOTYPE: new — "Catalog" (reference: recommendation-updates-two-columns.html): how many products the
// last update could recommend, split into available / excluded / nonvisible, from the console's overall
// stats. "View all stats" is the console's own OverallStats button and dialog.
import React from 'react';
import WarningAmber from '@mui/icons-material/WarningAmber';
import Inventory2Outlined from '@mui/icons-material/Inventory2Outlined';
import PeopleAltOutlined from '@mui/icons-material/PeopleAltOutlined';
import { RootState, useAppSelector, useTranslation } from '@/store';
import OverallStats from '@/components/ui/pages/personalization-settings/rules-settings/SystemStatus/OverallStats';
import { Card, Kicker } from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Cards.style';
import {
    Actions, BigNumber, Callout, CatalogCard as CatalogBody, CatalogHead, CustomerChip, Legend, StackBar
} from '@/components/ui/pages/personalization-settings/recommendation-updates/styles/Index.style';

export const formatCount = (value: number) => value.toLocaleString('en-US');

export const percentText = (part: number, total: number) => {
    if (part === 0 || total === 0) return '0%';
    const percent = (part / total) * 100;
    return percent < 1 ? '< 1%' : `${Math.round(percent)}%`;
};

const CatalogCard: React.FC = () => {
    const { translations } = useTranslation();
    const t = translations.personalizationRecommendationUpdates!;
    const { overallStats, exclusionStats } = useAppSelector((state: RootState) => state.boostAdminState.status);
    const statOf = (name: string) => Number(String(overallStats?.find((s) => s.name === name)?.stat ?? '0').replace(/[^\d.]/g, '')) || 0;

    const total = statOf('NumExportedItems');
    const excluded = statOf('NumExclusions');
    const nonvisible = statOf('NumNonvisibleItems');
    const available = statOf('NumUsableItems') || Math.max(0, total - excluded - nonvisible);
    const customers = statOf('NumTotalCustomers');
    const threshold = exclusionStats?.acceptablePercentExcludedThreshold ?? 50;
    const segments = [
        { key: 'available', value: available, label: t.legendAvailable },
        { key: 'excluded', value: excluded, label: t.legendExcluded },
        { key: 'nonvisible', value: nonvisible, label: t.legendNonvisible },
    ];

    return (
        <Card aria-labelledby='catalog-title' data-automationtestid='recommendation-updates-catalog-card'>
            <CatalogBody>
                <CatalogHead>
                    <div>
                        <Kicker id='catalog-title'><span aria-hidden='true'><Inventory2Outlined /></span>{t.kickerCatalog}</Kicker>
                        <BigNumber>
                            <b>{formatCount(available)}</b>
                            <span>{t.canBeRecommended.replace('__total__', formatCount(total))}</span>
                        </BigNumber>
                    </div>
                    <Actions sx={{ gap: '12px' }}>
                        <CustomerChip>
                            <PeopleAltOutlined aria-hidden='true' />
                            <span><b>{formatCount(customers)}</b> <span>{t.knownCustomers}</span></span>
                        </CustomerChip>
                        <OverallStats overallStats={overallStats} />
                    </Actions>
                </CatalogHead>
                <StackBar
                    role='img'
                    aria-label={t.catalogBarLabel
                        .replace('__available__', formatCount(available))
                        .replace('__excluded__', formatCount(excluded))
                        .replace('__nonvisible__', formatCount(nonvisible))
                        .replace('__total__', formatCount(total))}
                >
                    {segments.filter((s) => s.value > 0).map((s) => (
                        <span
                            key={s.key}
                            className={s.key}
                            style={{ flex: s.value }}
                            title={`${s.label}: ${formatCount(s.value)} (${percentText(s.value, total)})`}
                        />
                    ))}
                </StackBar>
                <Legend>
                    {segments.map((s) => <span key={s.key}><i className={s.key} />{s.label} <b>{formatCount(s.value)}</b></span>)}
                </Legend>
                {total > 0 && (excluded / total) * 100 > threshold && (
                    <Callout role='note'>
                        <WarningAmber aria-hidden='true' />
                        <span>
                            <b>
                                {t.excludedWarning
                                    .replace('__available__', formatCount(available))
                                    .replace('__total__', formatCount(total))
                                    .replace('__percent__', percentText(available, total))}
                            </b>{' '}
                            {t.excludedWarningDetail.replace('__excluded__', formatCount(excluded))}
                        </span>
                    </Callout>
                )}
            </CatalogBody>
        </Card>
    );
};

export default CatalogCard;
