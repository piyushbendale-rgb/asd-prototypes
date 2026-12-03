import React, { useEffect, useState } from 'react';
import { useTranslation } from '@/store';
import { BannerInlineSize, RESULTS_GRID_COLUMNS } from '@/models/Banner';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
// The action dialog's own frame, so the grid isn't wrapped in its confirmation <p>.
import ActionDialog from '@/components/ui/common/action-dialog/styles/Index.style';
import { HelpText } from '@/components/ui/pages/visual-promotions/banners/styles/BannerForm.style';
import {
    LegendSwatch, PositionGrid, PositionIntro, PositionLegend, PositionTile
} from '@/components/ui/pages/visual-promotions/banners/banner-page/styles/PositionDialog.style';

// Positions offered: the first three rows of the results (12 tiles on desktop).
const START_ROWS = 3;

export type InlineNeighbour = { title: string; position: number; size: BannerInlineSize };
export type TileState = 'free' | 'this' | 'taken' | 'nofit';

const cellsOf = (position: number, size: BannerInlineSize) => {
    const row = Math.floor((position - 1) / RESULTS_GRID_COLUMNS);
    const column = (position - 1) % RESULTS_GRID_COLUMNS;
    const cells: Array<number> = [];
    for (let r = 0; r < size.rows; r += 1) {
        for (let c = 0; c < Math.min(size.columns, RESULTS_GRID_COLUMNS - column); c += 1) {
            cells.push((row + r) * RESULTS_GRID_COLUMNS + column + c + 1);
        }
    }
    return cells;
};

// Whether a banner this size can start here: it must fit in the row and not cover another banner's tiles.
export const fitsAt = (position: number, size: BannerInlineSize, neighbours: Array<InlineNeighbour>) => {
    const column = (position - 1) % RESULTS_GRID_COLUMNS;
    if (column + size.columns > RESULTS_GRID_COLUMNS) return false;
    const taken = new Set(neighbours.flatMap((n) => cellsOf(n.position, n.size)));
    return cellsOf(position, size).every((cell) => !taken.has(cell));
};

// Where an Inline banner starts in one campaign's results. A grid of the first product positions, four to a row:
// a start is offered only where the banner fits in the row and doesn't cover another inline banner of the campaign.
// Selecting a start shows the tiles the banner covers.
const PositionDialog: React.FC<
    {
        open: boolean;
        campaignTitle: string;
        size: BannerInlineSize;
        neighbours: Array<InlineNeighbour>;
        initial: number | null;
        onCancel: () => void;
        onConfirm: (_position: number) => void;
    }
> = (
    {
        open,
        campaignTitle,
        size,
        neighbours,
        initial,
        onCancel,
        onConfirm
    }
) => {
        const { translations } = useTranslation();
        const t = translations.banners!;
        const [picked, setPicked] = useState<number | null>(initial);

        useEffect(() => {
            if (open) setPicked(initial);
        }, [open, initial]);

        const rows = START_ROWS + size.rows - 1;
        const mine = new Set(picked ? cellsOf(picked, size) : []);
        const owner = new Map<number, string>();
        neighbours.forEach((n) => cellsOf(n.position, n.size).forEach((cell) => owner.set(cell, n.title)));
        const lastColumn = Math.max(1, RESULTS_GRID_COLUMNS - size.columns + 1);

        const tiles = Array.from({ length: rows * RESULTS_GRID_COLUMNS }, (_v, i) => {
            const position = i + 1;
            const startable = position <= START_ROWS * RESULTS_GRID_COLUMNS;
            const canStart = startable && fitsAt(position, size, neighbours);
            const takenBy = owner.get(position);
            let state: TileState = 'free';
            if (mine.has(position)) state = 'this';
            else if (takenBy) state = 'taken';
            else if (!canStart) state = 'nofit';
            const label = takenBy
                ? t.formPositionTileTaken.replace('__position__', String(position)).replace('__banner__', takenBy)
                : canStart
                    ? t.formPositionTileAria.replace('__position__', String(position))
                    : t.formPositionTileNoFit.replace('__position__', String(position));
            const tile = (
                <PositionTile
                    key={position}
                    type='button'
                    state={state}
                    disabled={!canStart}
                    aria-label={label}
                    aria-pressed={picked === position}
                    onClick={() => setPicked(position)}
                    data-automationtestid={`banner-position-${position}`}
                >
                    {startable ? position : ''}
                </PositionTile>
            );
            return takenBy
                ? <Tooltip key={position} title={takenBy} placement='top'><span>{tile}</span></Tooltip>
                : tile;
        });

        return (
            <ActionDialog
                open={open}
                onClose={onCancel}
                onDisagree={onCancel}
                onAgree={() => picked && onConfirm(picked)}
                loading={false}
                disabled={!picked}
                title={t.formPositionTitle.replace('__campaign__', campaignTitle)}
                agreeText={picked ? t.formPositionAgree.replace('__position__', String(picked)) : t.formPositionAgreeNone}
                disagreeText={t.formCancelLabel}
            >
                <PositionIntro>
                    {t.formPositionText
                        .replace('__columns__', String(size.columns))
                        .replace('__rows__', String(size.rows))
                        .replace('__grid__', String(RESULTS_GRID_COLUMNS))
                        .replace('__last__', String(lastColumn))}
                </PositionIntro>
                <PositionGrid role='group' aria-label={t.formPositionTitle.replace('__campaign__', campaignTitle)} data-automationtestid='banner-position-grid'>
                    {tiles}
                </PositionGrid>
                <PositionLegend>
                    <span><LegendSwatch state='this' aria-hidden />{t.formPositionLegendThis}</span>
                    {neighbours.length > 0 && <span><LegendSwatch state='taken' aria-hidden />{t.formPositionLegendTaken}</span>}
                    <span><LegendSwatch state='nofit' aria-hidden />{t.formPositionLegendNoFit}</span>
                </PositionLegend>
                {size.columns > 2 && <HelpText sx={{ mt: '8px' }}>{t.formPositionMobile}</HelpText>}
            </ActionDialog>
        );
    };

export default PositionDialog;
