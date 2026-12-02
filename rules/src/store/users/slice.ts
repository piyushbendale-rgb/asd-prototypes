import { User } from '@/models/User';
import { MfaType } from '@/enums/mfa-type';
import { Website } from '@/models/Websites';
import TableState from '@/models/TableState';
import { UserRole } from '@/enums/user-roles';
import { setLocalStorageItem } from '@/utils/localStorage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import CursorPaginationState from '@/models/CursorPaginationState';

type FormState = {
    openDialog: boolean;
    formType: 'create' | 'edit';
    edited: boolean;
    openDiscardDialog: boolean;
    discardDialogConfirmationResolver?: (_value: boolean) => void;
};

export type FormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'OPEN_EDIT_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' }
    | { type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: (_value: boolean) => void };

export type UsersState = {
    users: Array<User>;
    currentUser: User | null;
    myAccountUser: User | null;
    currentUserManagementUser: User | null;
    isLoading: boolean;
    isUserManagementLoading: boolean
    isAdmin: boolean;
    orgLevelRoles: Array<UserRole> | null;
    siteLevelRoles: Array<UserRole> | null;
    formState: FormState;
    myAccountActiveTabIndex: number;
    accessibleSites: Array<Pick<Website, 'id' | 'siteId' | 'domainName' | 'name' | 'enabled'>> | null;
    activeSiteId: string | null;
    tableState: TableState;
    mfaType: MfaType[];
    cursorPaginationState: CursorPaginationState;
}

const initialState: UsersState = {
    users: [],
    currentUser: null,
    myAccountUser: null,
    currentUserManagementUser: null,
    isLoading: true,
    isUserManagementLoading: true,
    isAdmin: false, //TODO: Backend does not have any such role like admin, So need to evaluate if this prop is needed. We can directly map roles to roles present in column to make debugging easier.
    orgLevelRoles: null,
    siteLevelRoles: null,
    accessibleSites: null,
    activeSiteId: null,
    myAccountActiveTabIndex: 0,
    formState: {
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
        sorting: [],
    },
    mfaType: [],
    cursorPaginationState: {
        pageSize: 500,   // based on server side limit for now
        nextPageToken: null
    }
};

const usersSlice = createSlice({
    name: 'usersState',
    initialState,
    reducers: {
        setUsers: (state, action: PayloadAction<Array<User>>) => {
            return {
                ...state,
                users: action.payload
            };
        },
        setCurrentUser: (state, action: PayloadAction<User>) => {
            return {
                ...state,
                currentUser: action.payload
            };
        },
        setMyAccountUser: (state, action: PayloadAction<User>) => {
            return {
                ...state,
                myAccountUser: action.payload
            };
        },
        setIsLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setOrgLevelRoles: (state, action: PayloadAction<Array<UserRole> | undefined>) => {
            return {
                ...state,
                orgLevelRoles: action.payload ?? [],
                isAdmin: action.payload?.includes(UserRole.ROLE_SUPERUSER || UserRole.ROLE_DEVELOPER) ?? false
            };
        },
        setSiteLevelRoles: (state, action: PayloadAction<Array<UserRole>>) => {
            return {
                ...state,
                siteLevelRoles: action.payload ?? []
            };
        },
        setAccessibleSites: (state, action: PayloadAction<UsersState['accessibleSites']>) => {
            return {
                ...state,
                accessibleSites: action.payload ?? []
            };
        },
        setActiveSiteId: (state, action: PayloadAction<UsersState['activeSiteId']>) => {
            return {
                ...state,
                activeSiteId: action.payload
            };
        },
        setFormState: (state, action: PayloadAction<FormAction>) => {
            switch (action.payload.type) {
                case 'FORM_EDITED':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: true
                        }
                    };
                case 'FORM_RESETED':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: false
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: true,
                            openDiscardDialog: true,
                        },
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: true,
                            openDiscardDialog: false,
                        },
                    };
                case 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            openDiscardDialog: true,
                            discardDialogConfirmationResolver: action.payload.discardDialogConfirmationResolver
                        },
                    };
                default:
                    return state;
            }
        },
        setMyAccountActiveTabIndexState(state, action: PayloadAction<number>) {
            return {
                ...state,
                myAccountActiveTabIndex: action.payload
            };
        },
        setCurrentUserManagementUser: (state, action: PayloadAction<User>) => {
            return {
                ...state,
                currentUserManagementUser: action.payload
            };
        },
        setUserManagementLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isUserManagementLoading: action.payload
            };
        },
        setUserManagementTableState: (state, action: PayloadAction<TableState>) => {
            const newState = {
                ...state,
                tableState: {
                    activeId: action.payload.activeId,
                    pagination: action.payload.pagination ?? state.tableState.pagination,
                    sorting: action.payload.sorting ?? state.tableState.sorting,
                },
            };
            setLocalStorageItem('TableState_UserManagement', newState.tableState);
            return newState;
        },
        setUserManagementFormState: (state, action: PayloadAction<FormAction>) => {
            switch (action.payload.type) {
                case 'OPEN_CREATE_FORM':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            openDialog: true,
                            formType: 'create'

                        }
                    };
                case 'OPEN_EDIT_FORM':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            openDialog: true,
                            formType: 'edit'
                        }
                    };
                case 'CLOSE_FORM':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            openDialog: false,
                            edited: false,
                            openDiscardDialog: false
                        }
                    };
                case 'FORM_EDITED':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: true
                        }

                    };
                case 'FORM_RESETED':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: false
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: true,
                            openDiscardDialog: true,
                        },
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state,
                        formState: {
                            ...state.formState,
                            edited: true,
                            openDiscardDialog: false,
                        },
                    };
                default:
                    return state;
            }
        },
        setMFATypeState: (state, action: PayloadAction<MfaType[]>) => {
            return {
                ...state,
                mfaType: action.payload
            };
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
    setUsers,
    setCurrentUser,
    setMyAccountUser,
    setIsLoading,
    setOrgLevelRoles,
    setSiteLevelRoles,
    setAccessibleSites,
    setActiveSiteId,
    setMyAccountActiveTabIndexState,
    setFormState,
    setCurrentUserManagementUser,
    setUserManagementLoading,
    setUserManagementTableState,
    setUserManagementFormState,
    setMFATypeState,
    setCursorPaginationState
} = usersSlice.actions;
export default usersSlice;
