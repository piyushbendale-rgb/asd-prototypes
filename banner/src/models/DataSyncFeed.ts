import { IndexStatus } from '@/enums/index-status';
import { ValidationStatus } from '@/enums/validation-status';

// When there are any changes to the indexing process that require us to update the feed for any sync operation, 
// and those are not updated in the config, those will be mentioned here.

export interface DataSyncFeed {
    indexStatus: IndexStatus,
    lastIndexed: string | null,
    nextIndexTime: string | null,
    validationStatus: ValidationStatus,
    activeIndexVersion: string,
    executionMode: string,
    indexErrorMessage?: string,
    indexHintMessage?: string,
    indexRequestedBy?: string,
    validationMessage?: string,
    validationRequestedBy?: string,
    id?: number,
}
