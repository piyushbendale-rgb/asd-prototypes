// PROTOTYPE: round 1 of the Banners list exploration (archived 2026-12-01, kept for comparison; see list-variants/archive/README.md).
import dayjs from 'dayjs';
import React, { ReactNode, useEffect, useState } from 'react';
import { MRT_Row } from 'material-react-table';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import Icons from '@/components/ui/common/elements/Icons';
import DataTable from '@/components/ui/common/data-table/Index';
import Switch from '@/components/ui/common/elements/input/Switch';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import ButtonGroup from '@/components/ui/common/elements/input/ButtonGroup';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { Banner, BANNER_PLACEMENTS, BannerPlacement } from '@/models/Banner';
import { duplicateBannerAction, setTableStateAction } from '@/store/banners/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import MenuAction from '@/components/ui/pages/visual-promotions/banners/MenuAction';
import ContentPreview from '@/components/ui/pages/visual-promotions/banners/ContentPreview';
import useOpenBanner from '@/components/ui/pages/visual-promotions/banners/useOpenBanner';
import BannerThumbnail from '@/components/ui/pages/visual-promotions/banners/BannerThumbnail';
import UsedIn from '@/components/ui/pages/visual-promotions/banners/list-variants/UsedIn';
import useEnabledToggle from '@/components/ui/pages/visual-promotions/banners/list-variants/useEnabledToggle';
import { formatSchedule, getBannerStatus } from '@/components/ui/pages/visual-promotions/banners/helpers';
import { PreviewHead } from '@/components/ui/pages/visual-promotions/banners/styles/BannerForm.style';
import { BannerCell, NameRow, StatusText } from '@/components/ui/pages/visual-promotions/banners/styles/BannersList.style';
import { CampaignList, DetailPanel, MapRow, MapTile, PanelActions, PanelHead, PanelSection, SplitArea, ThumbButton } from '@/components/ui/pages/visual-promotions/banners/list-variants/styles/ListVariants.style';

const PANEL_WIDTH = 384; // 312 under the laptoplg breakpoint (ListVariants.style DetailPanel)

// Where the banner fits, drawn as the page it goes on (Primary, Secondary, Left beside Inline, Footer), with how
// many campaigns use each placement.
const PlacementMap: React.FC<{ banner: Banner }> = ({ banner }) => {
    const { translations } = useTranslation();
    const t = translations.banners!;
    const tile = (placement: BannerPlacement) => {
        const uses = banner.campaigns.filter((c) => c.placement === placement).length;
        const fits = banner.placements.includes(placement);
        return (
            <MapTile fits={fits} sx={placement === 'left' ? { flex: '0 0 30%' } : undefined}>
                {fits && <Icons.Check />}
                {t[`placement-${placement}`]}
                {uses > 0 && <span>· {uses}</span>}
            </MapTile>
        );
    };
    return (
        <div aria-label={BANNER_PLACEMENTS.filter((p) => banner.placements.includes(p)).map((p) => t[`placement-${p}`]).join(', ')} role='img'>
            <MapRow>{tile('header')}</MapRow>
            <MapRow>{tile('banner')}</MapRow>
            <MapRow sx={{ height: '56px' }}>{tile('left')}{tile('inline')}</MapRow>
            <MapRow>{tile('footer')}</MapRow>
        </div>
    );
};

// Direction 4, "Table + panel" (disclosure: details on the side). The table keeps search, sort and filters; picking
// a row opens a panel with the preview, where it fits, which campaigns use it, and Edit / Duplicate.
const TablePanel: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const t = translations.banners!;
    const { banners, tableState } = useAppSelector((state: RootState) => state.bannersState);
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
    const { loadingIds, toggle } = useEnabledToggle();
    const openBanner = useOpenBanner();
    const getColumnSize = useColumnSize(tableLayout.STATUS_CELL_WIDTH + tableLayout.OPTION_CELL_WIDTH + PANEL_WIDTH);

    // Open on the first banner, and keep a selection when the selected banner is deleted.
    useEffect(() => {
        if (banners.length === 0) setSelectedId(null);
        else if (selectedId === null || !banners.some((b: Banner) => b.id === selectedId)) setSelectedId(banners[0].id);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [banners]);

    const select = (id: number) => {
        setSelectedId(id);
        setDevice('desktop');
    };

    const selected = banners.find((b: Banner) => b.id === selectedId) ?? null;

    const columns = [
        {
            accessorKey: 'name',
            header: t.listColumnBannerLabel,
            Header: <DataTableHeader text={t.listColumnBannerLabel} />,
            size: getColumnSize(0.42),
            minSize: tableLayout.MIN_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            enableColumnFilter: false,
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<Banner>, renderedCellValue: ReactNode }) => (
                <BannerCell>
                    <ThumbButton
                        type='button'
                        aria-label={t.panelShowDetails.replace('__name__', row.original.name)}
                        aria-pressed={row.original.id === selectedId}
                        data-banner-id={row.original.id}
                        onClick={() => select(row.original.id)}
                    >
                        <BannerThumbnail content={row.original.desktop} />
                    </ThumbButton>
                    <NameRow>
                        <DataTableActionCell onClick={() => openBanner(row.original)}>{renderedCellValue}</DataTableActionCell>
                    </NameRow>
                </BannerCell>
            ),
        },
        {
            accessorKey: 'status',
            accessorFn: (row: Banner) => t[`status-${getBannerStatus(row)}`],
            header: t.listColumnStatusLabel,
            Header: <DataTableHeader text={t.listColumnStatusLabel} />,
            size: getColumnSize(0.13),
            minSize: tableLayout.MIN_CELL_WIDTH,
            enableColumnFilter: false,
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<Banner>, renderedCellValue: ReactNode }) => (
                <StatusText status={getBannerStatus(row.original)}>{renderedCellValue}</StatusText>
            ),
        },
        {
            accessorKey: 'startAt',
            accessorFn: (row: Banner) => formatSchedule(row, translations),
            sortingFn: 'SortDateRange',
            header: t.listColumnScheduleLabel,
            Header: <DataTableHeader text={t.listColumnScheduleLabel} />,
            enableColumnFilter: false,
            size: getColumnSize(0.25),
            minSize: tableLayout.MIN_CELL_WIDTH,
        },
        {
            accessorKey: 'campaigns',
            accessorFn: (row: Banner) => row.campaigns.length,
            header: t.listColumnUsedInLabel,
            Header: <DataTableHeader text={t.listColumnUsedInLabel} />,
            size: getColumnSize(0.2),
            minSize: tableLayout.MIN_CELL_WIDTH,
            enableColumnFilter: false,
            Cell: ({ row }: { row: MRT_Row<Banner> }) => <UsedIn banner={row.original} />,
        },
        {
            accessorKey: 'enabled',
            header: t.listColumnEnabledLabel,
            size: tableLayout.STATUS_CELL_WIDTH,
            enableSorting: false,
            enableColumnFilter: false,
            Cell: ({ row }: { row: MRT_Row<Banner> }) => (
                <Switch
                    checked={row.original.enabled}
                    label={row.original.enabled ? t.listEnabledLabel : t.listDisabledLabel}
                    onChange={(event) => toggle(row.original, event.target.checked)}
                    disabled={loadingIds.has(row.original.id)}
                    isLoading={loadingIds.has(row.original.id)}
                    data-automationtestid='banner-enabled-switch'
                />
            ),
        },
        {
            accessorKey: 'option',
            header: t.listColumnOptionsLabel,
            size: tableLayout.OPTION_CELL_WIDTH,
            enableSorting: false,
            enableColumnFilter: false,
            Cell: ({ row }: { row: MRT_Row<Banner> }) => <MenuAction bannerId={row.original.id} />,
        },
    ];

    const status = selected ? getBannerStatus(selected) : null;

    return (
        <SplitArea data-automationtestid='list'>
            {/* The console's DataTable sets its own row props, so a click anywhere in a row is caught here and
                mapped to the banner through the row's thumbnail button. */}
            <div
                onClickCapture={(event) => {
                    const id = (event.target as HTMLElement).closest('tr')?.querySelector<HTMLElement>('[data-banner-id]')?.dataset.bannerId;
                    if (id) select(Number(id));
                }}
            >
                <DataTable
                    data={banners}
                    columns={columns}
                    enableSorting={true}
                    enableGlobalFilter={true}
                    enableColumnFilters={false}
                    enableColumnResizing={true}
                    state={tableState}
                    getRowId={(row: Banner) => String(row.id)}
                    searchPlaceholder={t.searchPlaceholder}
                    tooltipTranslations={translations.application!.dataTable}
                    getTableState={
                        async (activeId, pagination, sorting) =>
                            await appDispatch(setTableStateAction(activeId, pagination, sorting))
                    }
                    onTableEvent={(_event) => appDispatch(trackUserflowEventAction(_event.type, _event.attributes))}
                />
            </div>
            {selected && status && (
                <DetailPanel aria-label={selected.name} data-automationtestid='banner-detail-panel'>
                    <PanelHead>
                        <h2 title={selected.name}>{selected.name}</h2>
                        <IconButton size='small' aria-label={t.panelCloseLabel} onClick={() => setSelectedId(null)} data-automationtestid='panel-closebutton'>
                            <Icons.Close />
                        </IconButton>
                    </PanelHead>
                    <PanelSection>
                        <PreviewHead>
                            <StatusText status={status}>{t[`status-${status}`]}</StatusText>
                            <ButtonGroup size='small' aria-label={t.formPreviewTitle}>
                                {(['desktop', 'mobile'] as const).map((option) => (
                                    <Button
                                        key={option}
                                        variant={device === option ? 'contained' : 'outlined'}
                                        onClick={() => setDevice(option)}
                                        aria-pressed={device === option}
                                        data-automationtestid={`panel-preview-${option}-button`}
                                    >
                                        {option === 'desktop' ? t.formPreviewDesktop : t.formPreviewMobile}
                                    </Button>
                                ))}
                            </ButtonGroup>
                        </PreviewHead>
                        <ContentPreview content={device === 'mobile' && selected.mobile ? selected.mobile : selected.desktop} device={device} />
                    </PanelSection>
                    <PanelSection>
                        <h3>{t.panelScheduleLabel}</h3>
                        <p>{formatSchedule(selected, translations)}</p>
                    </PanelSection>
                    <PanelSection>
                        <h3>{t.panelFitsLabel}</h3>
                        <PlacementMap banner={selected} />
                    </PanelSection>
                    <PanelSection>
                        <h3>{t.panelUsedInLabel} ({selected.campaigns.length})</h3>
                        {selected.campaigns.length === 0
                            ? <p>{t.panelNotUsedText}</p>
                            : (
                                <CampaignList>
                                    {selected.campaigns.map((campaign) => (
                                        <li key={`${campaign.id}-${campaign.placement}`}>
                                            <span title={campaign.title}>{campaign.title}</span>
                                            <span>{t[`placement-${campaign.placement}`]}</span>
                                        </li>
                                    ))}
                                </CampaignList>
                            )}
                    </PanelSection>
                    <PanelSection>
                        <h3>{t.panelUpdatedLabel}</h3>
                        <p>{dayjs(selected.updatedAt).local().format('MM/DD/YYYY')}</p>
                    </PanelSection>
                    <PanelActions>
                        <Button variant='outlined' onClick={() => appDispatch(duplicateBannerAction(selected))} data-automationtestid='panel-duplicatebutton'>
                            {t.panelDuplicateLabel}
                        </Button>
                        <Button variant='contained' startIcon={<Icons.EditOutlined />} onClick={() => openBanner(selected)} data-automationtestid='panel-editbutton'>
                            {t.panelEditLabel}
                        </Button>
                    </PanelActions>
                </DetailPanel>
            )}
        </SplitArea>
    );
};

export default TablePanel;
