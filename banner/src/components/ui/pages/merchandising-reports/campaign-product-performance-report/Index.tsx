import React from 'react';
import { ReportName } from '@/enums/report-name';
import Grid from '@/components/ui/common/elements/layout/Grid';
import PageHeader from '@/components/ui/application/page-header/Index';
import PageContent from '@/components/ui/pages/merchandising-reports/campaign-product-performance-report/PageContent';

const CampaignProductPerformanceReport: React.FC<
    {
        report: ReportName,
        liveboardId: string
    }
> = (
    {
        report,
        liveboardId
    }
) => {
        return (
            <Grid
                container
                spacing={1}
                sx={{ width: '100%', m: 0 }}>
                <PageHeader />
                <PageContent
                    report={report}
                    liveboardId={liveboardId}
                />
            </Grid>
        );
    };

export default CampaignProductPerformanceReport;
