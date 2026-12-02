import theme from '@/components/theme';
import React, { useState } from 'react';
import { useTranslation } from '@/store';
import Box from '@/components/ui/common/elements/layout/Box';
import DataTable from '@/components/ui/common/data-table/Index';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { OverallStat } from '@/models/PersonalizationSettingsStats';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { Dialog, StyledStatContainer } from '@/components/ui/pages/personalization-settings/rules-settings/SystemStatus/styles/OverallStats.style';

const EMPTY_OVERALL_STATS: OverallStat[] = [];

const OverallStats: React.FC<
    {
        overallStats: OverallStat[] | null
    }
> = (
    {
        overallStats
    }
) => {
        const [isOverallStatsDialogOpen, setIsOverallStatsDialogOpen] = useState<boolean>(false);
        const { translations } = useTranslation();
        const columns = [
            {
                accessorKey: 'name',
                header: '',
                // TODO: change all the translations to overallStatsLabel-[key] and overallStatsDescription-[key]
                accessorFn: (row: OverallStat) => translations.personalizationSettings!['overallStatsLabel' + row.name] ?? row.name,
                Cell: ({ row, renderedCellValue }: { row: { original: OverallStat }, renderedCellValue: React.ReactNode }) => {
                    return (
                        <Tooltip enterDelay={500} title={translations.personalizationSettings!['overallStatsDescription' + row.original.name] ?? row.original.name}>
                            <StyledStatContainer sx={{ color: row.original.isPublic ? null : theme.palette.deepOrange.dark4 }}>
                                {renderedCellValue}
                                {!row.original.isPublic && <LockOutlinedIcon fontSize="small" />}
                            </StyledStatContainer>
                        </Tooltip>
                    );
                }
            },
            {
                accessorKey: 'stat',
                header: '',
                muiTableBodyCellProps: { align: 'right' as const }
            },
        ];
        return (
            <>
                <Button variant="outlined" onClick={() => setIsOverallStatsDialogOpen(true)}>
                    {translations.personalizationSettings!.viewAllStatsButtonLabel}
                </Button>
                <Dialog
                    open={isOverallStatsDialogOpen}
                    onClose={() => setIsOverallStatsDialogOpen(false)}
                    aria-hidden='false'
                    title={translations.personalizationSettings!.allStatsDialogTitle}
                >
                    <Box data-dialog="body" sx={{ padding: '24px' }}>
                        <DataTable
                            enableTableHead={false}
                            searchPlaceholder={translations.personalizationSettings!.searchStatPlaceholder}
                            columns={columns}
                            data={overallStats ?? EMPTY_OVERALL_STATS}
                            enablePagination={false}
                            enableGlobalFilter
                            enableSorting={false}
                            muiTableContainerProps={{
                                sx: {
                                    maxHeight: '100%'
                                }
                            }}
                        />
                    </Box>
                    <Box data-dialog="action">
                        <Button
                            variant="contained"
                            onClick={() => setIsOverallStatsDialogOpen(false)}
                            data-automationtestid='closebutton'
                        >
                            {translations.personalizationSettings!.allStatsDialogCloseButtonLabel}
                        </Button>
                    </Box>
                </Dialog>
            </>
        );
    };

export default OverallStats;
