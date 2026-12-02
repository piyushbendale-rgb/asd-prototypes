// PROTOTYPE: modified from management-console@01ecf895d — breadcrumbs can hide the back arrow (hideBackButton).
import PageModel from '@/models/Page';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type BreadCrumbs = {
    state: 'LOADING' | 'ACTIVE' | 'INACTIVE';
    segments?: Array<string> | null;
    // PROTOTYPE: true hides the back arrow before the trail (the Add / Edit Banner page has Cancel instead).
    hideBackButton?: boolean;
    backwardNavigation?: { 
        url: string, 
        transitionOptions?: { 
            shallow?: boolean, 
            scroll?: boolean,
            locale?: string | false,
            unstable_skipClientCache?: boolean, 
        } 
    } | null;
};

export type PageState = {
    page: PageModel;
    breadcrumbs: BreadCrumbs;
}

const initBackwardNavigation: BreadCrumbs['backwardNavigation'] = {
    url: '',
    transitionOptions: {
        shallow: false,
        scroll: true,
        locale: false,
        unstable_skipClientCache: false,
    }
};

const initialState: PageState = {
    page: {} as PageModel,
    breadcrumbs: {
        state: 'INACTIVE',
        segments: null,
        backwardNavigation: initBackwardNavigation,
    }
};

const pageSlice = createSlice({
    name: 'pageState',
    initialState,
    reducers: {
        setPage: (state, action: PayloadAction<PageModel>) => {
            return {
                ...state,
                page: action.payload
            };
        },
        setBreadcrumbs: (state, action: PayloadAction<BreadCrumbs>) => {
            return {
                ...state,
                breadcrumbs: {
                    ...state.breadcrumbs,
                    state: action.payload.state,
                    segments: action.payload.state === 'INACTIVE' ? null : action.payload.segments,
                    hideBackButton: action.payload.state === 'INACTIVE' ? false : Boolean(action.payload.hideBackButton),
                    backwardNavigation: (action.payload.state === 'INACTIVE' ? initBackwardNavigation : action.payload.backwardNavigation) ?? null,
                }
            };
        }
    }
});

export const { setPage, setBreadcrumbs } = pageSlice.actions;
export default pageSlice;
