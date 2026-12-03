import dayjs from 'dayjs';
import React, { ReactNode, useMemo } from 'react';
import { MRT_Row } from 'material-react-table';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import { Asset, AssetType } from '@/models/Asset';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import DataTable from '@/components/ui/common/data-table/Index';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import { setTableStateAction } from '@/store/assets/action';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import { formatUpdated } from '@/components/ui/pages/visual-promotions/banners/helpers';
import AssetMenu from '@/components/ui/pages/visual-promotions/assets/AssetMenu';
import AssetThumbnail from '@/components/ui/pages/visual-promotions/assets/AssetThumbnail';
import { matchesQuery, usedInLabel } from '@/components/ui/pages/visual-promotions/assets/helpers';
import {
    BannerCell, Grid, NameBlock, NameRow, NoDataWrap, TypeCell, UsedInList, UsedInText
} from '@/components/ui/pages/visual-promotions/banners/styles/BannersList.style';

export const TYPE_ICONS: Record<AssetType, keyof typeof Icons> = {
    image: 'Image',
    html: 'CodeOutlined',
    video: 'PlayCircleOutlineOutlined',
};

// The banner list's table (banners/BannersList): the asset (thumbnail, name, then its type), the
// banners that use it, when it changed, and the row menu. The name opens Edit Asset.
const AssetsList: React.FC<
    {
        query: string;
        type: AssetType | null;
        onEdit: (_asset: Asset) => void;
    }
> = (
    {
        query,
        type,
        onEdit
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const t = translations.assets!;
        const { assets, tableState } = useAppSelector((state: RootState) => state.assetsState);
        // In a white card, like the Banners table: 16px padding and a 1px border each side.
        const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH + 34);
        // Memoized: the console table treats a new data array as new data and re-renders forever.
        const visible = useMemo(
            () => assets.filter((asset: Asset) => matchesQuery(asset, query) && (!type || asset.type === type)),
            [assets, query, type]
        );

        const columns = [
            {
                accessorKey: 'name',
                header: t.listColumnAssetLabel,
                Header: <DataTableHeader text={t.listColumnAssetLabel} />,
                size: getColumnSize(0.5),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                sortingFn: 'SortLexicographically',
                enableColumnFilter: false,
                Cell: ({ row, renderedCellValue }: { row: MRT_Row<Asset>, renderedCellValue: ReactNode }) => {
                    const TypeIcon = Icons[TYPE_ICONS[row.original.type]] as React.ElementType;
                    return (
                        <BannerCell>
                            <AssetThumbnail asset={row.original} />
                            <NameBlock>
                                <NameRow>
                                    <DataTableActionCell onClick={() => onEdit(row.original)}>
                                        {renderedCellValue}
                                    </DataTableActionCell>
                                </NameRow>
                                <TypeCell>
                                    <TypeIcon />{t[`type-${row.original.type}`]}
                                </TypeCell>
                            </NameBlock>
                        </BannerCell>
                    );
                },
            },
            {
                accessorKey: 'usedIn',
                accessorFn: (row: Asset) => usedInLabel(row.usedIn.length, translations),
                sortingFn: (rowA: { original: Asset }, rowB: { original: Asset }) => rowA.original.usedIn.length - rowB.original.usedIn.length,
                header: t.listColumnUsedInLabel,
                Header: <DataTableHeader text={t.listColumnUsedInLabel} />,
                size: getColumnSize(0.22),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                enableColumnFilter: false,
                Cell: ({ row, renderedCellValue }: { row: MRT_Row<Asset>, renderedCellValue: ReactNode }) => {
                    const { usedIn } = row.original;
                    if (usedIn.length === 0) return <UsedInText muted>{renderedCellValue}</UsedInText>;
                    return (
                        <Tooltip
                            placement='top'
                            title={
                                <>
                                    {t.listUsedInTooltipTitle}
                                    <UsedInList>
                                        {usedIn.map((banner) => <li key={banner.id}>{banner.name}</li>)}
                                    </UsedInList>
                                </>
                            }
                        >
                            <UsedInText tabIndex={0} data-automationtestid='asset-used-in'>{renderedCellValue}</UsedInText>
                        </Tooltip>
                    );
                },
            },
            {
                accessorKey: 'updatedAt',
                accessorFn: (row: Asset) => dayjs(row.updatedAt).local(),
                sortingFn: 'SortChronologically',
                enableColumnFilter: false,
                header: t.listColumnLastUpdatedLabel,
                Header: <DataTableHeader text={t.listColumnLastUpdatedLabel} />,
                size: getColumnSize(0.28),
                minSize: tableLayout.MIN_CELL_WIDTH,
                Cell: ({ row }: { row: MRT_Row<Asset> }) => <>{formatUpdated(row.original.updatedAt)}</>,
            },
            {
                accessorKey: 'option',
                header: t.listColumnOptionsLabel,
                size: tableLayout.OPTION_CELL_WIDTH,
                minSize: tableLayout.MIN_CELL_WIDTH,
                enableSorting: false,
                enableColumnFilter: false,
                Cell: ({ row }: { row: MRT_Row<Asset> }) => <AssetMenu asset={row.original} onEdit={onEdit} />,
            },
        ];

        if (visible.length === 0) {
            const text = query.trim()
                ? t.listNoResultsText.replace('__query__', query.trim())
                : t.listNoTypeText.replace('__type__', type ? t[`type-${type}`].toLowerCase() : '');
            return <NoDataWrap><NoDataBox text={text} /></NoDataWrap>;
        }

        return (
            <Grid
                container
                spacing={1}
                data-automationtestid='list'
            >
                <Box>
                    <DataTable
                        data={visible}
                        columns={columns}
                        enableSorting={true}
                        enableGlobalFilter={false}
                        enableColumnFilters={true}
                        enableColumnResizing={true}
                        state={tableState}
                        getRowId={(row: Asset) => String(row.id)}
                        tooltipTranslations={translations.application!.dataTable}
                        getTableState={
                            async (activeId, pagination, sorting) =>
                                await appDispatch(setTableStateAction(activeId, pagination, sorting))
                        }
                        onTableEvent={(_event) => {
                            appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                        }}
                    />
                </Box>
            </Grid>
        );
    };

export default AssetsList;
