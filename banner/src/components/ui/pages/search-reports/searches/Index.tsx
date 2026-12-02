import React from 'react';
import { ReportName } from '@/enums/report-name';
import Grid from '@/components/ui/common/elements/layout/Grid';
import PageHeader from '@/components/ui/application/page-header/Index';
import PageContent from '@/components/ui/pages/search-reports/searches/PageContent';

const SearchesReport: React.FC<
    {
        report: ReportName,
        liveboardId: string,
        optionalLiveBoardIds?: string[];
    }
> = (
    {
        report,
        liveboardId,
        optionalLiveBoardIds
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
                    optionalLiveBoardIds={optionalLiveBoardIds}
                />
            </Grid>
        );
    };

export default SearchesReport;
