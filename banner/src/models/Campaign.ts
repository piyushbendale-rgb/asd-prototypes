import { Product } from '@/models/SearchProducts';

export interface ConflictError {
    existingCampaignID: number;
    existingCampaignName: string;
    triggerValue: string;
}

export interface CheckConflictResponse {
    conflict: boolean;
    conflictErrors?: ConflictError[];
    globalCampaignConflict?: ConflictError;
}

export interface Boost {
    field: string;
    operator: string;
    direction: string;
    operand: any;
    beaconBoost?: boolean;
}

interface Trigger {
    data: TriggerData;
    id?: number;
    internalId?: string;
    name?: string;
}

interface TriggerData {
    queries: Array<Query>;
    tags: Array<Tag>;
    locations: Array<Location>;
    filters: Array<Filter>
}

interface Query {
    value: string;
    type: string
}

interface Tag {
    tag: string
}

interface Location {
    id: any;
    subdivision: string;
    country: string
}

interface Filter {
    field: string;
    value: string
}

export interface Content {
    placement: string;
    config: Config;
    type: string;
    title: string;
    src: string;
    href: string;
    alt: string;
    width: string;
    height: string;
    html: string;
    index?: number;
    id?: number
}

interface Config {
    inlineIndex: any
    slotIndex?: number;
}

interface ContextQuery {
    query: string;
    type: string
}

interface ContextData {
    filters: Array<Filter>;
    queries: Array<ContextQuery>;
}

interface Context {
    data: ContextData;
    id?: number;
    internalId?: string
}

interface ProductRule {
    data: RuleData;
    internalId?: string
}

interface RuleData {
    field: string;
    operator: string;
    direction: string;
    operand: any;
    order: any
}

interface PublishStatus {
    id: string | null;
    status: string;
    text: string;
    type: 'merch-campaign' | string;
    statusAt: string;
    createdAt: string;
}

export interface AddedProducts {
    code: string;
    position: number;
    internalId?: string;
    slotIndex?: number;
    id?: string;
}

export interface RemoveProducts {
    code: string;
    internalId?: string
}

export interface Slots {
    boosts: Array<Boost>;
    positions: number[];
    index: number;
    label: string;
    id?: number;
}

export interface Campaign {
    title: string;
    enabled: boolean;
    triggerType: string;
    pinShift: boolean;
    personalized: boolean;
    startAt: string | null;
    endAt: string | null;
    updatedAt: string;
    facetOrder: Array<string>;
    boosts: Array<Boost>;
    addedProducts: AddedProducts[];
    addedProductIdsToSlotIndexMap: { [productUid: string]: number };
    removedProductIdsMap: { [productUid: string]: number };
    removedProducts: RemoveProducts[];
    unpinningRules: Array<{ field: string, operator: string, operand: Array<string> }>
    triggers: Array<Trigger>;
    contents: Array<Content>;
    contexts: Array<Context>;
    productRules: Array<ProductRule>;
    slots: Array<Slots>;
    abExperimentFlag: string;
    abParentCampaignId: number;
    deactivatedAt?: string;
    id?: number | null;
    cursor: number;
    publishStatus: PublishStatus | null;
    boostsHash?: string;
    slotPositionMap?: Record<number, number>;
};
