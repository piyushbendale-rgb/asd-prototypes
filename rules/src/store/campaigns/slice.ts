import dayjs from 'dayjs';
import { Campaign } from '@/models/Campaign';
import TableState from '@/models/TableState';
import { setWindowItem } from '@/store/windowStore';
import { setLocalStorageItem } from '@/utils/localStorage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import CursorPaginationState from '@/models/CursorPaginationState';
import { ExperimentalFlagType } from '@/enums/experimental-flag-type';

type MoveFormState = {
    openDialog: boolean;
    formType: 'create' | 'edit';
    edited: boolean;
    openDiscardDialog: boolean;
};

type InsightsHubCampaignCounts = {
    forever: number;
    over3Months: number;
    over1Month: number;
};

export type MoveFormAction = { type: 'OPEN_MOVE_FORM' }
    | { type: 'CLOSE_MOVE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };

type CampaignsState = {
    isLoading: boolean;
    campaigns: Array<number> | null;
    globalCampaigns: Array<number>
    firstGlobalCampaign: number | null;
    targetedCampaigns: Array<number>;
    liveTargetedParentCampaigns: { [id: number]: number };
    liveTargetedChildCampaigns: { [abParentCampaignId: number]: Array<number> }
    selectedCampaigns: Array<number>;
    selectedFolderCampaigns: Array<number>;
    openDiscardDialog: boolean;
    moveFormState: MoveFormState;
    tableState: TableState;
    cursorPaginationState: CursorPaginationState;
    insightsHubCampaignCounts: InsightsHubCampaignCounts;
}

const initialState: CampaignsState = {
    isLoading: true,
    campaigns: null,
    globalCampaigns: [],
    firstGlobalCampaign: null,
    targetedCampaigns: [],
    liveTargetedParentCampaigns: {},
    liveTargetedChildCampaigns: {},
    selectedCampaigns: [],
    selectedFolderCampaigns: [],
    openDiscardDialog: false,
    moveFormState: {
        openDialog: false,
        formType: 'create',
        edited: false,
        openDiscardDialog: false
    },
    tableState: {
        pagination: {
            pageIndex: 0,
            pageSize: 10,
        },
        activeId: null,
        sorting: []
    },
    cursorPaginationState: {
        pageSize: 500,
        nextPageToken: null
    },
    insightsHubCampaignCounts: {
        forever: 0,
        over3Months: 0,
        over1Month: 0
    },
};

const campaignsSlice = createSlice({
    name: 'campaignsState',
    initialState,
    reducers: {
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setCampaigns: (state, action: PayloadAction<Campaign[]>) => {
            const now = new Date();
            const campaignsArr = [...action.payload].sort((a, b) => Number(a.id) - Number(b.id));

            const {
                campaigns,
                campaignsMap,
                globalCampaigns,
                targetedCampaigns,
                liveTargetedParentCampaigns,
                liveTargetedChildCampaigns,
                insightsHubCampaignCounts
            } = campaignsArr.reduce(
                (acc, campaign) => {
                    const id = campaign.id ?? 0;
                    const isGlobal = campaign.triggerType === 'global';
                    const isVariation = campaign.abExperimentFlag === ExperimentalFlagType.VARIATION;
                    const isOriginal = campaign.abExperimentFlag === ExperimentalFlagType.ORIGINAL;

                    acc.campaigns.push(id);
                    acc.campaignsMap[id] = campaign;

                    if (isGlobal) {
                        acc.globalCampaigns.push(id);
                    }

                    if (!isGlobal && !isVariation) {
                        acc.targetedCampaigns.push(id);
                        if (!campaign.startAt && !campaign.endAt) {
                            acc.insightsHubCampaignCounts.forever += 1;
                        } else if (campaign.startAt && campaign.endAt) {
                            const monthsFromNow = dayjs(campaign.endAt).diff(dayjs(), 'month');
                            if (Math.abs(monthsFromNow) < 1) {
                                acc.insightsHubCampaignCounts.over1Month += 1;
                            } else if (Math.abs(monthsFromNow) < 3) {
                                acc.insightsHubCampaignCounts.over3Months += 1;
                            }
                        }
                    }

                    if (isOriginal) {
                        acc.liveTargetedParentCampaigns[id] = id;
                    }

                    if (isVariation) {
                        const parentId = campaign.abParentCampaignId ?? 0;
                        (acc.liveTargetedChildCampaigns[parentId] ??= []).push(id);
                    }

                    return acc;
                },
                {
                    campaigns: [] as number[],
                    campaignsMap: {} as Record<number, Campaign>,
                    globalCampaigns: [] as number[],
                    targetedCampaigns: [] as number[],
                    liveTargetedParentCampaigns: {} as Record<number, number>,
                    liveTargetedChildCampaigns: {} as Record<number, number[]>,
                    insightsHubCampaignCounts: { forever: 0, over3Months: 0, over1Month: 0 },
                }
            );

            const indefiniteCampaign = globalCampaigns.find((gcId) => {
                const campaign = campaignsMap[gcId];
                return campaign.startAt === null && campaign.endAt === null;
            });

            const activeDateRangeGlobalCampaign = globalCampaigns.find((gcId) => {
                const campaign = campaignsMap[gcId];
                // exclude indefinite
                if (!campaign.startAt && !campaign.endAt) return false;
                const start = campaign.startAt ? new Date(campaign.startAt) : null;
                const end = campaign.endAt ? new Date(campaign.endAt) : null;
                return (!start || start <= now) && (!end || end >= now);
            });

            const firstGlobalCampaign = activeDateRangeGlobalCampaign ?? indefiniteCampaign ?? null;

            setWindowItem('campaignsMap', campaignsMap);

            return {
                ...state,
                campaigns,
                globalCampaigns,
                firstGlobalCampaign,
                targetedCampaigns,
                liveTargetedParentCampaigns,
                liveTargetedChildCampaigns,
                insightsHubCampaignCounts
            };
        },
        setSelectedCampaigns: (state, action: PayloadAction<Array<number>>) => {
            return {
                ...state,
                selectedCampaigns: action.payload
            };
        },
        setSelectedFolderCampaigns: (state, action: PayloadAction<Array<number>>) => {
            return {
                ...state,
                selectedFolderCampaigns: action.payload
            };
        },
        setMoveFormState: (state, action: PayloadAction<MoveFormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_MOVE_FORM':
                    return {
                        ...state,
                        moveFormState: {
                            ...state.moveFormState,
                            openDialog: true,
                            formType: 'create'
                        }
                    };
                case 'CLOSE_MOVE_FORM':
                    return {
                        ...state,
                        moveFormState: {
                            ...state.moveFormState,
                            openDialog: false,
                            edited: false,
                            openDiscardDialog: false
                        }
                    };
                case 'FORM_EDITED':
                    return {
                        ...state,
                        moveFormState: {
                            ...state.moveFormState,
                            edited: true
                        }
                    };
                case 'FORM_RESETED':
                    return {
                        ...state,
                        moveFormState: {
                            ...state.moveFormState,
                            edited: false
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        moveFormState: {
                            ...state.moveFormState,
                            edited: true,
                            openDiscardDialog: true,
                        },
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        moveFormState: {
                            ...state.moveFormState,
                            edited: true,
                            openDiscardDialog: false,
                        },
                    };
                default:
                    return state;
            }
        },
        setTableState: (state, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                tableState: {
                    activeId: action.payload.activeId,
                    pagination: action.payload.pagination ?? state.tableState.pagination,
                    sorting: action.payload.sorting ?? state.tableState.sorting
                }
            };
            setLocalStorageItem('TableState_Campaigns', newState.tableState);
            return newState;
        },
        setCursorPaginationState: (state, action: PayloadAction<{ nextPageToken: string | null }>) => {
            return {
                ...state,
                cursorPaginationState: {
                    ...state.cursorPaginationState,
                    nextPageToken: action.payload.nextPageToken
                }
            };
        },
    }
});

export const {
    setCampaigns,
    setMoveFormState,
    setIsLoadingState,
    setSelectedCampaigns,
    setSelectedFolderCampaigns,
    setTableState,
    setCursorPaginationState
} = campaignsSlice.actions;
export default campaignsSlice;
