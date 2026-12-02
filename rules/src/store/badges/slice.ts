import TableState from '@/models/TableState';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Badge, FormattedLocationType, FormattedTemplate, Location, Template } from '@/models/Badge';

type FormState = {
    openDialog: boolean;
    formType: 'create' | 'edit';
    edited: boolean;
    openDiscardDialog: boolean;
};

export type FormAction = { type: 'OPEN_CREATE_FORM' }
    | { type: 'OPEN_EDIT_FORM' }
    | { type: 'CLOSE_FORM' }
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };

type BadgesState = {
    badges: Badge[];
    sectionBadges: Record<string, Badge[]>;
    templates: FormattedTemplate[] | null,
    globalTemplates: Template[] | null,
    siteTemplates: Template[] | null,
    locations: FormattedLocationType[] | null,
    currentBadge: Badge | null;
    isLoading: boolean;
    openDiscardDialog: boolean;
    formState: FormState;
    tableState: TableState;
    badgesActiveTabIndex: number;
}

const initialState: BadgesState = {
    badges: [],
    sectionBadges: {},
    templates: [],
    siteTemplates: [],
    globalTemplates: [],
    locations: null,
    currentBadge: null,
    isLoading: true,
    openDiscardDialog: false,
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
        sorting: []
    },
    badgesActiveTabIndex: 0
};

const badgesSlice = createSlice({
    name: 'badgesState',
    initialState,
    reducers: {
        setBadges: (state: BadgesState, action: PayloadAction<Badge[]>) => {
            const sectionBadges = action.payload.reduce((acc: Record<string, Badge[]>, badge: Badge) => {
                if (!acc[badge.location]) {
                    acc[badge.location] = [];
                }
                acc[badge.location].push(badge);
                return acc;
            }, {});

            Object.keys(sectionBadges).forEach((key: string) => {
                sectionBadges[key] = sectionBadges[key].sort((a: Badge, b: Badge) => a.priority < b.priority ? -1 : 1);
            });

            const sections = Object.keys(sectionBadges);
            const previousSections = Object.keys(state.sectionBadges);
            const currentLocation = previousSections[state.badgesActiveTabIndex];

            const currentSectionIndex = currentLocation
                ? sections.indexOf(currentLocation)
                : -1;

            const badgesActiveTabIndex = sections.length > 0
                ? Math.max(currentSectionIndex, 0)
                : 0;

            return {
                ...state,
                badges: action.payload,
                sectionBadges,
                badgesActiveTabIndex
            };
        },
        setSectionBadges: (state: BadgesState, action: PayloadAction<{ badges: Badge[], location: string }>) => {
            return {
                ...state,
                sectionBadges: {
                    ...state.sectionBadges,
                    [action.payload.location]: action.payload.badges
                }
            };
        },
        setCurrentBadge: (state: BadgesState, action: PayloadAction<Badge | null>) => {
            return {
                ...state,
                currentBadge: action.payload
            };
        },
        setIsLoadingState: (state: BadgesState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setIsLoadingFieldValuesState: (state: BadgesState, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoadingFieldValues: action.payload
            };
        },
        setBadgesActiveTabIndexState: (state, action: PayloadAction<number>) => {
            return {
                ...state,
                badgesActiveTabIndex: action.payload
            };
        },
        setTableState: (state: BadgesState, action: PayloadAction<number | string | null>) => {
            return {
                ...state,
                tableState: {
                    ...state.tableState,
                    activeId: action.payload
                }
            };
        },
        setFormState: (state, action: PayloadAction<FormAction>) => {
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
                        currentBadge: null,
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
        setTemplateAndLocations: (state: BadgesState, action: PayloadAction<{ templates: Template[], locations: Location }>) => {
            const { locations, templates } = action.payload;
            let formattedLocations: FormattedLocationType[] = [];
            for (const key in action.payload.locations) {
                formattedLocations = [...formattedLocations, ...locations[key as keyof Location].map(l =>
                    ({ label: l.name, value: key + '/' + l.tag, key }))];
            }
            return {
                ...state,
                templates: templates.map(t => ({
                    ...t,
                    locations: t.locations.reduce((acc: FormattedLocationType[], l) =>
                        [...acc, ...formattedLocations.filter(loc => loc.key === l)], [])
                })),
                globalTemplates: templates.filter(t => t.global),
                siteTemplates: templates.filter(t => !t.global),
                locations: formattedLocations
            };
        },
    }
});

export const {
    setBadges,
    setCurrentBadge,
    setIsLoadingState,
    setIsLoadingFieldValuesState,
    setBadgesActiveTabIndexState,
    setTableState,
    setFormState,
    setTemplateAndLocations,
    setSectionBadges
} = badgesSlice.actions;

export default badgesSlice;
