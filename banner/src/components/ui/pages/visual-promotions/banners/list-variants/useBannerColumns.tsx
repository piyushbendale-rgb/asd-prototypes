import dayjs from 'dayjs';
import React, { ReactNode } from 'react';
import { MRT_Row } from 'material-react-table';
import { useTranslation } from '@/store';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import { Banner } from '@/models/Banner';
import Icons from '@/components/ui/common/elements/Icons';
import Switch from '@/components/ui/common/elements/input/Switch';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import MenuAction from '@/components/ui/pages/visual-promotions/banners/MenuAction';
import useOpenBanner from '@/components/ui/pages/visual-promotions/banners/useOpenBanner';
import UsedIn from '@/components/ui/pages/visual-promotions/banners/list-variants/UsedIn';
import BannerMedia from '@/components/ui/pages/visual-promotions/banners/list-variants/BannerMedia';
import useEnabledToggle from '@/components/ui/pages/visual-promotions/banners/list-variants/useEnabledToggle';
import { formatSchedule, getBannerStatus } from '@/components/ui/pages/visual-promotions/banners/helpers';
import { StatusText } from '@/components/ui/pages/visual-promotions/banners/styles/BannersList.style';
import { MediaButton } from '@/components/ui/pages/visual-promotions/banners/list-variants/styles/ListVariants.style';
import { MobileFrame, PreviewCell, PreviewName, TablePreview } from '@/components/ui/pages/visual-promotions/banners/list-variants/styles/Round3.style';

export type PreviewSize = 'medium' | 'large';

// The Current table's columns (BannersList) for round 3: no Fits; a big preview in the Banner column (160px, or
// 320px with the mobile version beside it); Status only where no group heading already says it.
const useBannerColumns = ({ preview, showStatus, showUpdated = true }: { preview: PreviewSize; showStatus: boolean; showUpdated?: boolean }) => {
    const { translations } = useTranslation();
    const t = translations.banners!;
    const openBanner = useOpenBanner();
    const { loadingIds, toggle } = useEnabledToggle();
    const getColumnSize = useColumnSize(tableLayout.STATUS_CELL_WIDTH + tableLayout.OPTION_CELL_WIDTH);
    const large = preview === 'large';

    // Shares of the width left after Enabled and Options; they add up to 1 for each combination.
    const share = {
        banner: large ? 0.56 : 0.4 + (showStatus ? 0 : 0.1) + (showUpdated ? 0 : 0.12),
        status: 0.1,
        schedule: large ? 0.2 : 0.2,
        usedIn: large ? 0.24 : 0.14,
        updated: 0.16,
    };

    const columns = [
        {
            accessorKey: 'name',
            header: t.listColumnBannerLabel,
            Header: <DataTableHeader text={t.listColumnBannerLabel} />,
            size: getColumnSize(share.banner),
            minSize: tableLayout.MIN_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            enableColumnFilter: false,
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<Banner>, renderedCellValue: ReactNode }) => {
                const banner = row.original;
                return (
                    <PreviewCell>
                        <TablePreview large={large}>
                            {/* Mouse shortcut to Edit; the name is the keyboard path. */}
                            <MediaButton type='button' tabIndex={-1} aria-hidden='true' onClick={() => openBanner(banner)}>
                                <BannerMedia banner={banner} showMobile={false} />
                            </MediaButton>
                        </TablePreview>
                        {large && (
                            <MobileFrame aria-hidden='true' title={banner.mobile ? t.listMobileVariantTooltip : t.formPreviewSameAsDesktop}>
                                {banner.mobile?.type === 'image' && banner.mobile.src
                                    // eslint-disable-next-line @next/next/no-img-element
                                    ? <img src={banner.mobile.src} alt='' loading='lazy' />
                                    : <span>{t.formPreviewSameAsDesktop}</span>}
                            </MobileFrame>
                        )}
                        <PreviewName>
                            <DataTableActionCell onClick={() => openBanner(banner)}>{renderedCellValue}</DataTableActionCell>
                            {!large && banner.mobile && (
                                <span><Icons.SmartphoneOutlined />{t.listMobileVariantTooltip}</span>
                            )}
                        </PreviewName>
                    </PreviewCell>
                );
            },
        },
        ...(showStatus ? [{
            accessorKey: 'status',
            accessorFn: (row: Banner) => t[`status-${getBannerStatus(row)}`],
            header: t.listColumnStatusLabel,
            Header: <DataTableHeader text={t.listColumnStatusLabel} />,
            size: getColumnSize(share.status),
            minSize: tableLayout.MIN_CELL_WIDTH,
            enableColumnFilter: false,
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<Banner>, renderedCellValue: ReactNode }) => (
                <StatusText status={getBannerStatus(row.original)}>{renderedCellValue}</StatusText>
            ),
        }] : []),
        {
            accessorKey: 'startAt',
            accessorFn: (row: Banner) => formatSchedule(row, translations),
            sortingFn: 'SortDateRange',
            header: t.listColumnScheduleLabel,
            Header: <DataTableHeader text={t.listColumnScheduleLabel} />,
            enableColumnFilter: false,
            size: getColumnSize(share.schedule),
            minSize: tableLayout.MIN_CELL_WIDTH,
        },
        {
            accessorKey: 'campaigns',
            accessorFn: (row: Banner) => row.campaigns.length,
            header: t.listColumnUsedInLabel,
            Header: <DataTableHeader text={t.listColumnUsedInLabel} />,
            size: getColumnSize(share.usedIn),
            minSize: tableLayout.MIN_CELL_WIDTH,
            enableColumnFilter: false,
            Cell: ({ row }: { row: MRT_Row<Banner> }) => <UsedIn banner={row.original} />,
        },
        ...(showUpdated && !large ? [{
            accessorKey: 'updatedAt',
            accessorFn: (row: Banner) => dayjs(row.updatedAt).local(),
            sortingFn: 'SortChronologically',
            enableColumnFilter: false,
            header: t.listColumnLastUpdatedLabel,
            Header: <DataTableHeader text={t.listColumnLastUpdatedLabel} />,
            size: getColumnSize(share.updated),
            minSize: tableLayout.MIN_CELL_WIDTH,
            Cell: ({ row }: { row: MRT_Row<Banner> }) => <>{dayjs(row.original.updatedAt).local().format('MM/DD/YYYY')}</>,
        }] : []),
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

    return columns;
};

export default useBannerColumns;
