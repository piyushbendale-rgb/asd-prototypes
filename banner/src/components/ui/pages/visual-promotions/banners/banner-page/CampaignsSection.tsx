import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import { getList } from '@/services/api/campaigns';
import { BannerCampaignUsage, BannerInlineSize, BannerPlacement, DEFAULT_INLINE_SIZE } from '@/models/Banner';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import Switch from '@/components/ui/common/elements/input/Switch';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import Button from '@/components/ui/common/elements/input/Button/Index';
import ButtonGroup from '@/components/ui/common/elements/input/ButtonGroup';
import ActionDialog from '@/components/ui/common/action-dialog/Index';
import { useSelectedWebsite, useTranslation } from '@/store';
import SearchField from '@/components/ui/pages/visual-promotions/banners/SearchField';
import { getBannerStatus } from '@/components/ui/pages/visual-promotions/banners/helpers';
import { StatusChip } from '@/components/ui/pages/visual-promotions/banners/styles/BannersList.style';
import { SectionProps } from '@/components/ui/pages/visual-promotions/banners/banner-page/types';
import PositionDialog, { fitsAt, InlineNeighbour } from '@/components/ui/pages/visual-promotions/banners/banner-page/PositionDialog';
import { HelpText } from '@/components/ui/pages/visual-promotions/banners/styles/BannerForm.style';
import {
    CampaignsEmpty, CampaignsTable, CampaignsToolbar, CampaignTitle, Card, CardHead, CardSubtitle, CardTitle,
    InlinePosition, PlacementTaken
} from '@/components/ui/pages/visual-promotions/banners/banner-page/styles/BannerPage.style';

// Global: a Default Campaign in the console (triggerType 'global'), runs across the whole site. Local: every other
// trigger (search, category / filter, landing page …), runs only where it targets.
type CampaignScope = 'global' | 'local';
type ScopeFilter = 'all' | CampaignScope;

type CampaignRowData = {
    id: number;
    title: string;
    scope: CampaignScope;
    enabled: boolean;
    startAt: string | null;
    endAt: string | null;
    // The banners in this campaign, with their placement (and, inline, where they start and the tiles they cover).
    banners: Array<{ id: number; title: string; placement: BannerPlacement; position?: number; size?: BannerInlineSize }>;
};

const SCOPE_FILTERS: Array<ScopeFilter> = ['all', 'global', 'local'];
const SKELETON_ROWS = 5;
const COLUMNS = 5;

// A campaign shows one banner per placement. Inline banners are the exception: each sits at its own position in the
// results, so several can share a campaign.
const onePerCampaign = (placement: BannerPlacement) => placement !== 'inline';

// Every campaign on the site, each with a switch that shows this banner in it (in the one placement chosen under
// Where It Fits). A Global / Local filter and a search narrow the table; Global campaigns come first. The "In
// <placement>" column says which banner a campaign shows there now; turning this one on there asks to replace it,
// and saving takes the other banner out of that campaign. An Inline banner instead starts at a product position in
// each campaign: turning it on asks for one (PositionDialog), and the row shows it with Change. Saved with the
// banner, like the rest of the form.
const CampaignsSection: React.FC<SectionProps> = (
    {
        values,
        setFieldValue
    }
) => {
    const router = useRouter();
    const selectedWebsite = useSelectedWebsite();
    const { translations } = useTranslation();
    const t = translations.banners!;
    const [campaigns, setCampaigns] = useState<Array<CampaignRowData>>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [failed, setFailed] = useState<boolean>(false);
    const [scope, setScope] = useState<ScopeFilter>('all');
    const [query, setQuery] = useState('');
    const [replacing, setReplacing] = useState<CampaignRowData | null>(null);
    // Inline: the campaign whose position is being chosen (turning on, or Change).
    const [positioning, setPositioning] = useState<CampaignRowData | null>(null);
    const placement = values.placements[0] ?? null;
    // Editing: this banner's own id, so it doesn't count as "another banner" in its campaigns.
    const ownId = router.query.id ? Number(router.query.id) : null;

    const load = useCallback(() => {
        if (!selectedWebsite.siteId) return () => undefined;
        let active = true;
        setIsLoading(true);
        setFailed(false);
        getList(selectedWebsite.siteId)
            .then((response) => {
                if (!active) return;
                const rows = response.data.merchandisingCampaigns.map((c): CampaignRowData => ({
                    id: Number(c.id),
                    title: c.title,
                    scope: c.triggerType === 'global' ? 'global' : 'local',
                    enabled: c.enabled,
                    startAt: c.startAt,
                    endAt: c.endAt,
                    banners: (c.contents ?? [])
                        .filter((content) => content.id !== undefined)
                        .map((content) => {
                            const config = content.config as { inlineIndex?: number; inlineSize?: BannerInlineSize } | undefined;
                            return {
                                id: Number(content.id),
                                title: content.title,
                                placement: content.placement as BannerPlacement,
                                position: config?.inlineIndex,
                                size: config?.inlineSize,
                            };
                        }),
                }));
                // Global first, then by name. Stays put when a switch changes, so rows don't jump.
                rows.sort((a, b) => (a.scope === b.scope ? a.title.localeCompare(b.title) : a.scope === 'global' ? -1 : 1));
                setCampaigns(rows);
            })
            .catch(() => active && setFailed(true))
            .finally(() => active && setIsLoading(false));
        return () => {
            active = false;
        };
    }, [selectedWebsite.siteId]);

    // The other banners a campaign shows in this banner's placement.
    const othersHere = (campaign: CampaignRowData) => (placement
        ? campaign.banners.filter((b) => b.placement === placement && b.id !== ownId)
        : []);
    const namesOf = (campaign: CampaignRowData) => othersHere(campaign).map((b) => b.title).join(', ');
    const isInline = placement === 'inline';
    const inlineSize = values.inlineSize ?? DEFAULT_INLINE_SIZE;
    const neighboursIn = (campaign: CampaignRowData): Array<InlineNeighbour> => othersHere(campaign)
        .map((b) => ({ title: b.title, position: b.position ?? 1, size: b.size ?? DEFAULT_INLINE_SIZE }));
    const positionIn = (campaignId: number) => values.campaigns.find((c) => c.id === campaignId)?.position ?? null;
    // Suggested start: the first position the banner fits.
    const firstFree = (campaign: CampaignRowData) => {
        for (let position = 1; position <= 12; position += 1) {
            if (fitsAt(position, inlineSize, neighboursIn(campaign))) return position;
        }
        return null;
    };

    useEffect(() => load(), [load]);

    const used = useMemo(() => new Set(values.campaigns.map((c) => c.id)), [values.campaigns]);
    const counts = useMemo(() => ({
        all: campaigns.length,
        global: campaigns.filter((c) => c.scope === 'global').length,
        local: campaigns.filter((c) => c.scope === 'local').length,
    }), [campaigns]);

    const needle = query.trim().toLowerCase();
    const shown = campaigns.filter((c) => (scope === 'all' || c.scope === scope) && (!needle || c.title.toLowerCase().includes(needle)));

    const setUsed = (campaign: CampaignRowData, on: boolean, confirmed = false) => {
        if (!placement) return;
        if (on && !confirmed && placement === 'inline') {
            setPositioning(campaign);
            return;
        }
        if (on && !confirmed && onePerCampaign(placement) && othersHere(campaign).length > 0) {
            setReplacing(campaign);
            return;
        }
        if (on) {
            const added: BannerCampaignUsage = { id: campaign.id, title: campaign.title, placement };
            setFieldValue('campaigns', [...values.campaigns, added]);
        } else {
            setFieldValue('campaigns', values.campaigns.filter((c) => c.id !== campaign.id));
        }
    };

    const confirmPosition = (position: number) => {
        if (!positioning || !placement) return;
        const exists = values.campaigns.some((c) => c.id === positioning.id);
        setFieldValue('campaigns', exists
            ? values.campaigns.map((c) => (c.id === positioning.id ? { ...c, position } : c))
            : [...values.campaigns, { id: positioning.id, title: positioning.title, placement, position }]);
        setPositioning(null);
    };

    // The "In Inline now" cell: this banner's position (with Change) and the other inline banners there. They share
    // the campaign, so no warning.
    const inlineCell = (campaign: CampaignRowData, isUsed: boolean) => {
        const others = othersHere(campaign);
        const position = positionIn(campaign.id);
        return (
            <>
                {isUsed && (
                    <InlinePosition>
                        <strong>{t.formCampaignsPosition.replace('__position__', String(position ?? 1))}</strong>
                        <Button
                            variant='text'
                            size='small'
                            onClick={() => setPositioning(campaign)}
                            aria-label={t.formCampaignsPositionChangeAria.replace('__campaign__', campaign.title)}
                            data-automationtestid='banner-campaign-position-change'
                        >
                            {t.formCampaignsPositionChange}
                        </Button>
                    </InlinePosition>
                )}
                {others.map((b) => (
                    <PlacementTaken key={b.id} empty>
                        {t.formCampaignsOtherInline.replace('__banner__', b.title).replace('__position__', String(b.position ?? 1))}
                    </PlacementTaken>
                ))}
                {!isUsed && others.length === 0 && <PlacementTaken empty>{t.formCampaignsPlacementEmpty}</PlacementTaken>}
            </>
        );
    };

    const body = () => {
        if (isLoading) {
            return Array.from({ length: SKELETON_ROWS }, (_v, i) => (
                <tr key={i}>
                    <td><Skeleton variant='rounded' width={34} height={14} /></td>
                    <td><Skeleton variant='text' width='70%' /></td>
                    <td><Skeleton variant='text' width={40} /></td>
                    <td><Skeleton variant='text' width='60%' /></td>
                    <td><Skeleton variant='rounded' width={72} height={24} /></td>
                </tr>
            ));
        }
        if (shown.length === 0) {
            return (
                <tr>
                    <td colSpan={COLUMNS}>
                        <CampaignsEmpty>{needle || scope !== 'all' ? t.formCampaignsNoMatch : t.formCampaignsNoCampaigns}</CampaignsEmpty>
                    </td>
                </tr>
            );
        }
        return shown.map((campaign) => {
            const status = getBannerStatus({ draft: false, ...campaign });
            const inputId = `banner-campaign-use-${campaign.id}`;
            const isUsed = used.has(campaign.id);
            const names = namesOf(campaign);
            const replaces = isUsed && placement !== null && onePerCampaign(placement) && names !== '';
            return (
                <tr key={campaign.id} data-automationtestid={`banner-campaign-${campaign.id}`}>
                    <td>
                        <Switch
                            id={inputId}
                            checked={isUsed}
                            disabled={!placement}
                            onChange={(_event, checked) => setUsed(campaign, checked)}
                            data-automationtestid='banner-campaign-use'
                        />
                    </td>
                    <td><CampaignTitle htmlFor={inputId}>{campaign.title}</CampaignTitle></td>
                    <td>{t[`campaignScope-${campaign.scope}`]}</td>
                    <td data-automationtestid='banner-campaign-placement'>
                        {isInline && inlineCell(campaign, isUsed)}
                        {!isInline && names === '' && <PlacementTaken empty>{t.formCampaignsPlacementEmpty}</PlacementTaken>}
                        {!isInline && names !== '' && (
                            <PlacementTaken>
                                <Icons.WarningAmberOutlined aria-hidden />
                                {replaces ? t.formCampaignsReplaces.replace('__banner__', names) : names}
                            </PlacementTaken>
                        )}
                    </td>
                    <td><StatusChip size='small' status={status} label={t[`status-${status}`]} /></td>
                </tr>
            );
        });
    };

    return (
        <Card data-automationtestid='banner-campaigns'>
            <CardHead>
                <CardTitle>{t.formCampaignsTitle}</CardTitle>
                <CardSubtitle>
                    {placement
                        ? t.formCampaignsSubtitle.replace('__placement__', t[`placement-${placement}`])
                        : t.formCampaignsSubtitleNoPlacement}
                </CardSubtitle>
            </CardHead>

            {failed
                ? (
                    <Box>
                        <NoDataBox text={t.formCampaignsLoadFailed} />
                        <Button variant='outlined' sx={{ mt: 2 }} onClick={() => load()} data-automationtestid='banner-campaigns-retry'>
                            {t.summaryRetry}
                        </Button>
                    </Box>
                )
                : (
                    <>
                        <CampaignsToolbar>
                            <SearchField value={query} placeholder={t.formCampaignsSearchPlaceholder} onChange={setQuery} testId='banner-campaign-search' />
                            <ButtonGroup aria-label={t.formCampaignsScopeLabel}>
                                {SCOPE_FILTERS.map((value) => (
                                    <Button
                                        key={value}
                                        variant='outlined'
                                        aria-pressed={scope === value}
                                        onClick={() => setScope(value)}
                                        data-automationtestid={`banner-campaign-filter-${value}`}
                                    >
                                        {t[`formCampaignsScope-${value}`]}{isLoading ? '' : ` (${counts[value]})`}
                                    </Button>
                                ))}
                            </ButtonGroup>
                        </CampaignsToolbar>
                        {scope === 'global' && <HelpText sx={{ mb: '8px' }}>{t.formCampaignsGlobalHelp}</HelpText>}
                        {scope === 'local' && <HelpText sx={{ mb: '8px' }}>{t.formCampaignsLocalHelp}</HelpText>}
                        {!placement && <HelpText sx={{ mb: '8px' }}>{t.formCampaignsNeedsPlacement}</HelpText>}
                        <CampaignsTable aria-label={t.formCampaignsTitle} aria-busy={isLoading}>
                            <thead>
                                <tr>
                                    <th>{t.formCampaignsColumnUse}</th>
                                    <th>{t.formCampaignsColumnCampaign}</th>
                                    <th>{t.formCampaignsColumnType}</th>
                                    <th>
                                        {placement
                                            ? t.formCampaignsColumnPlacement.replace('__placement__', t[`placement-${placement}`])
                                            : t.formCampaignsColumnPlacementNone}
                                    </th>
                                    <th>{t.formCampaignsColumnStatus}</th>
                                </tr>
                            </thead>
                            <tbody>{body()}</tbody>
                        </CampaignsTable>
                    </>
                )}

            {positioning && (
                <PositionDialog
                    open
                    campaignTitle={positioning.title}
                    size={inlineSize}
                    neighbours={neighboursIn(positioning)}
                    initial={positionIn(positioning.id) ?? firstFree(positioning)}
                    onCancel={() => setPositioning(null)}
                    onConfirm={confirmPosition}
                />
            )}

            {replacing && placement && (
                <ActionDialog
                    openDialog
                    loading={false}
                    title={t.formCampaignsReplaceTitle.split('__banner__').join(namesOf(replacing))}
                    confirmationText={t.formCampaignsReplaceText
                        .replace('__campaign__', replacing.title)
                        .replace('__placement__', t[`placement-${placement}`])
                        .split('__banner__').join(namesOf(replacing))}
                    agreeText={t.formCampaignsReplaceAgree}
                    disagreeText={t.formCancelLabel}
                    handleClose={() => setReplacing(null)}
                    handleAction={() => {
                        setUsed(replacing, true, true);
                        setReplacing(null);
                    }}
                />
            )}
        </Card>
    );
};

export default CampaignsSection;
