import { SalesExtractionStatus } from '@/enums/sales-extraction-status';

export interface SystemStatus {
    status: string;
    lastUpdatedAt: string;
    statusMessage: string;
};

export interface SystemStatusResponse {
    overallStatus: string;
    lastGeneratorCompletion: string;
    message: string;
};

export interface SalesExtractionStatusResponse {
    message: string;
    status: SalesExtractionStatus;
    numSalesPulled?: number;
    numFailedMonths?: number;
    duration?: number;
    completedAt?: string | null;
}
