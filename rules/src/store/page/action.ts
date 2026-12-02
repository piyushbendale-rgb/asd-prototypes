import PageModel from '@/models/Page';
import { AppDispatch } from '@/store';
import { setPage, setBreadcrumbs, BreadCrumbs } from '@/store/page/slice';

export const setPageAction = (page: PageModel) =>
    (dispatch: AppDispatch) => {
        dispatch(setPage(page));
    };

export const setBreadcrumbsAction = (breadcrumbs: BreadCrumbs) =>
    (dispatch: AppDispatch) => {
        dispatch(setBreadcrumbs(breadcrumbs));
    };
