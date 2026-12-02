import React from 'react';
import { FormikHelpers } from 'formik';
import { MRT_Row } from 'material-react-table';
import { getWindowItem } from '@/store/windowStore';
import { tableLayout } from '@/store/app-config/slice';
import DataTable from '@/components/ui/common/data-table/Index';
import { RootState, useAppSelector, useTranslation } from '@/store';
import { SuggestedCopyAction } from '@/enums/copy-site-suggested-action';
import { CopyCampaignPreviewDetail } from '@/models/CopyCampaignPreviewDetail';
import { Container, SectionTitle, SelectionBox, ActionText } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/multi-site-copy/styles/CopyActionSummary.style';

type FormData = {
    activeTabIndex: number,
    campaignId: number,
    actions: string[],
    siteIds: string[],
    targetSiteCampaigns: Array<{
        siteId: string;
        campaignId: number | null;
        overwrite: boolean
    }>
};

const CopyActionSummary: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
    }
> = (
    {
        setFieldValue
    }
) => {

        const { translations } = useTranslation();
        const websitesMapBySiteId = getWindowItem('websitesMapBySiteId');
        const { copyCampaignPreviewDetails } = useAppSelector((state: RootState) => state.campaignEditorState);

        const columns = [
            {
                accessorKey: 'siteID',
                accessorFn: (row: { siteID: string }) => websitesMapBySiteId?.[row.siteID]?.name,
                header: translations.campaignEditor!.copyCampaignSummarySiteIdLabel,
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                sortingFn: 'SortLexicographically',
            },
            {
                accessorKey: 'reasons',
                header: translations.campaignEditor!.copyCampaignSummaryStatusLabel,
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                sortingFn: 'SortLexicographically',
                Cell: ({ row }: { row: MRT_Row<CopyCampaignPreviewDetail> }) => {
                    const { reasons, suggestedAction } = row.original;
                    const action = suggestedAction as SuggestedCopyAction;

                    const hasReason = Boolean(reasons?.message);

                    const label = hasReason
                        ? reasons.message
                        : translations.copySite?.[`SuggestedCopyStatus-${action}`] ?? '-';

                    return (
                        <ActionText isNotAllowed={action === SuggestedCopyAction.COPY_NOT_ALLOWED}>
                            {label}
                        </ActionText>
                    );
                }
            },
            {
                accessorKey: 'suggestedAction',
                header: translations.campaignEditor!.copyCampaignSummaryActionsLabel,
                size: tableLayout.STATUS_CELL_WIDTH,
                minSize: tableLayout.MIN_CELL_WIDTH,
                Cell: ({ row }: { row: MRT_Row<CopyCampaignPreviewDetail> }) => {
                    const action = row.original.suggestedAction as SuggestedCopyAction;

                    const label = translations.copySite?.[`SuggestedCopyAction-${action}`] ?? '-';

                    const isNotAllowed = action === SuggestedCopyAction.COPY_NOT_ALLOWED;

                    return (
                        <ActionText isNotAllowed={isNotAllowed}>
                            {label}
                        </ActionText>
                    );
                }
            }
        ];

        const handleSelectedRowData = async (data: MRT_Row<CopyCampaignPreviewDetail>[]) => {
            setFieldValue('targetSiteCampaigns', data.map((row) => ({
                siteId: row.original.siteID,
                campaignId: row.original?.existingCampaignID || null,
                overwrite: (row.original?.existingCampaignID || 0) > 0,
            })));
        };

        return (
            <Container>
                <SectionTitle>
                    {translations.campaignEditor!.copyCampaignSummarySectionTitle}
                </SectionTitle>

                <SelectionBox sx={{ height: '498px', overflow: 'auto' }}>
                    <DataTable
                        columns={columns}
                        data={copyCampaignPreviewDetails}
                        enableRowSelection={(row) => row.original.selectable}
                        getSelectedRowData={handleSelectedRowData}
                        enableSorting={true}
                        enablePagination={false}
                        searchPlaceholder={translations.campaignEditor!.copyCampaignSummarySearchPlaceholderLabel}
                        tooltipTranslations={translations.application!.dataTable}
                    />
                </SelectionBox>
            </Container>
        );
    };

export default CopyActionSummary;
