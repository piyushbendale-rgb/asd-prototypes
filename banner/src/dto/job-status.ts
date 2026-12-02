// Copy job operation types
export const CopyJobOperationType = {
    SITE_COPY: 'siteCopy',
    MERCHANDISING_IMPORT: 'merchandisingImport',
} as const;

export type CopyJobOperationType =
    (typeof CopyJobOperationType)[keyof typeof CopyJobOperationType];

// Personalization status
export const PersonalizationStatus = {
    COMPLETED: 'Completed',
    IN_PROGRESS: 'InProgress',
    NOT_STARTED: 'NotStarted',
    FAILED: 'Failed',
    UNKNOWN: 'Unknown',
} as const;

export type PersonalizationStatus =
    (typeof PersonalizationStatus)[keyof typeof PersonalizationStatus];

// Job status response schema
export interface JobStatusResponseSchema {
    status: string;
    startedAt?: string | null;
    finishedAt?: string | null;
    message?: string;
    operationType: CopyJobOperationType;
    sourceSiteId: string;
    targetSiteId?: string | null;
    targetDomainName?: string | null;
    personalizationStatus?: PersonalizationStatus | null;
    migration: boolean;
}
