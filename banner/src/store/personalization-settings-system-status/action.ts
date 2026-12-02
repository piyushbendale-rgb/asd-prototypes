import { AppThunk } from '@/store';
import { setBoostRulesTableState, setContextualGroupingsTableState, setGlobalExclusionsTableState, setInactiveProductsTableState } from '@/store/personalization-settings-system-status/slice';

export const setStatusBoostRulesTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean, id: string }> | null): AppThunk =>
    dispatch =>
        dispatch(setBoostRulesTableState({ activeId, pagination, sorting }));

export const setStatusContextualGroupingsTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean, id: string }> | null): AppThunk =>
    dispatch =>
        dispatch(setContextualGroupingsTableState({ activeId, pagination, sorting }));

export const setStatusGlobalExclusionsTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean, id: string }> | null): AppThunk =>
    dispatch =>
        dispatch(setGlobalExclusionsTableState({ activeId, pagination, sorting }));

export const setStatusInactiveProductsTableStateAction = (
    activeId: number | string | null,
    pagination: { pageIndex: number; pageSize: number } | null,
    sorting: Array<{ desc: boolean, id: string }> | null): AppThunk =>
    dispatch =>
        dispatch(setInactiveProductsTableState({ activeId, pagination, sorting }));
