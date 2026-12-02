import { FeedFormatType } from '@/enums/feed-format-type';
import { FeedStreamingMode } from '@/enums/streaming-mode';

// This model contains all feed related configurations which users can read and write, but are not used for any indexing process (update).
// TODO: Both parser are missing in core-api type
export interface Feed {
    websiteId: number,
    format: FeedFormatType | null,
    updateIntervalMinutes: number | null,
    allowedIndexRetryCount?: number,
    streamingMode: FeedStreamingMode,
    authType?: string,
    boostFunctions?: string,
    boostQuery?: string,
    currentIndexRetryCount?: number,
    customParser?: boolean,
    enableAutoComplete?: boolean,
    enableDidYouMean?: boolean,
    enableElevation?: boolean,
    enableMerchandising?: boolean,
    encoding?: string,
    formatConfig?: string,
    indexName?: string,
    indexTimeSlot?: string,
    key?: number,
    merchandisingEnabled?: boolean,
    name?: string,
    password?: string,
    phraseFields?: string,
    schemaVersion?: number,
    shopifyElevatedToken?: string | null,
    sort?: string,
    triggerFeedUpdate?: boolean,
    updateUrl?: string,
    url?: string,
    username?: string,
    id?: number,
}
