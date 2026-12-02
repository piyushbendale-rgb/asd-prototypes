import React, { useReducer } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import SearchConfigurationName from '@/enums/search-configuration-name';
import { HVMFieldConfigurations } from '@/models/HVMFieldConfigurations';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { RootState, useAppDispatch, useAppSelector, useTranslation, useSearchConfigurations } from '@/store';
import { removeHVMFieldConfigurationsAction, setCurrentHVMFieldConfigurationsAction, setFormAction } from '@/store/hvm-field-configurations/action';

type MenuState = {
    anchorEl: HTMLElement | null;
    openDialog: boolean;
    loading: boolean;
};

type Action =
    | { type: 'SET_ANCHOR_EL'; payload: HTMLElement | null }
    | { type: 'SET_DELETE_INPROCESS_LOADING'; payload: boolean }
    | { type: 'SET_OPEN_DELETE_DIALOG' }
    | { type: 'RESET' };

const initialState: MenuState = {
    anchorEl: null,
    openDialog: false,
    loading: false,
};

function reducer(state: MenuState, action: Action): MenuState {
    switch (action.type) {
        case 'SET_ANCHOR_EL':
            return { ...state, anchorEl: action.payload };
        case 'SET_OPEN_DELETE_DIALOG':
            return { ...state, anchorEl: null, openDialog: true };
        case 'SET_DELETE_INPROCESS_LOADING':
            return { ...state, loading: action.payload };
        default: //RESET state
            return initialState;
    }
}

const MenuAction: React.FC<
    {
        HVMFieldConfigurationsId: number | null
    }
> = (
    {
        HVMFieldConfigurationsId
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { searchConfigurations } = useSearchConfigurations();
        const { HVMFieldConfigurations } = useAppSelector((state: RootState) => state.HVMFieldConfigurationsState);

        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl, openDialog, loading } = state;
        const openMenu = Boolean(anchorEl);

        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
            dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });

        const handleDelete = () => dispatch({ type: 'SET_OPEN_DELETE_DIALOG' });

        const handleClose = () => dispatch({ type: 'RESET' }); //Default state 

        const handleDeleteField = async () => {
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: true });
            await appDispatch(removeHVMFieldConfigurationsAction(HVMFieldConfigurationsId ?? 0));
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: false });
            handleClose();
        };

        const openEditForm = () => {
            const conversationalFields = HVMFieldConfigurations.find(({ id }: HVMFieldConfigurations) => id === HVMFieldConfigurationsId);
            appDispatch(setCurrentHVMFieldConfigurationsAction(conversationalFields ?? null));
            appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
        };

        const handleEditAction = () => {
            handleClose();
            openEditForm();
        };

        const menuItems = [
            {
                key: 'Edit',
                onClick: handleEditAction,
                children: translations.coreMappings!.conversationalMappingListMenuActionEditLabel,
            },
            {
                key: 'Delete',
                onClick: handleDelete,
                disabled: (
                    HVMFieldConfigurations.find(({ id }) => id === HVMFieldConfigurationsId)?.enabled
                    && (Number(searchConfigurations?.[SearchConfigurationName.CONVERSATIONAL_SEARCH_ENABLED]?.value)
                        || Number(searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_ENABLED]?.value))
                    && HVMFieldConfigurations.filter((field) => field.enabled).length === 1
                ) ? true : false,
                children: (
                    <Tooltip title={(
                        HVMFieldConfigurations.find(({ id }) => id === HVMFieldConfigurationsId)?.enabled
                        && (Number(searchConfigurations?.[SearchConfigurationName.CONVERSATIONAL_SEARCH_ENABLED]?.value)
                            || Number(searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_ENABLED]?.value))
                        && HVMFieldConfigurations.filter((field) => field.enabled).length === 1
                    )
                        ? translations.coreMappings!.conversationalMappingListLastEnabledFieldTooltip
                        : ''
                    }>
                        <Box
                            sx={{ pointerEvents: 'auto' }}
                            onClick={(event) => (
                                HVMFieldConfigurations.find(({ id }) => id === HVMFieldConfigurationsId)?.enabled
                                && (Number(searchConfigurations?.[SearchConfigurationName.CONVERSATIONAL_SEARCH_ENABLED]?.value)
                                    || Number(searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_ENABLED]?.value))
                                && HVMFieldConfigurations.filter((field) => field.enabled).length === 1
                            ) && event.stopPropagation()}
                        >
                            {translations.coreMappings!.conversationalMappingListMenuActionDeleteLabel}
                        </Box>
                    </Tooltip>
                )
            },
        ];

        if (HVMFieldConfigurationsId === null) {
            menuItems.splice(-1);
        }
        return (
            <>
                <ActionMenu
                    menuItems={menuItems}
                    open={openMenu}
                    anchorEl={anchorEl}
                    onClose={handleClose}
                    onClickActionBtn={handleClick}
                />
                <DeleteDialog
                    loading={loading}
                    openDialog={openDialog}
                    handleClose={handleClose}
                    handleAction={handleDeleteField}
                    title={translations.coreMappings!.deleteConversationalMappingDialogTitle}
                    disagreeText={translations.coreMappings!.deleteConversationalMappingDialogActionButtonCancelLabel}
                    agreeText={translations.coreMappings!.deleteConversationalMappingDialogActionButtonDeleteLabel}
                    confirmationText={translations.coreMappings!.deleteConversationalMappingDialogContentConfirmationText}
                />
            </>
        );
    };

export default MenuAction;
