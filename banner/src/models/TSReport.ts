import { ReportName } from '@/enums/report-name';

export interface TSReport {
    report: ReportName;
    liveboardId: string;
    optionalLiveBoardIds?: string[];
}
