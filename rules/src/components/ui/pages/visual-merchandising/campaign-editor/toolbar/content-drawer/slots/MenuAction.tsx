import React, { useReducer } from 'react';
import { Campaign } from '@/models/Campaign';
import Icons from '@/components/ui/common/elements/Icons';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { inheritSlotBoostRulesAction } from '@/store/campaign-editor/slot-action';
import { useAppDispatch, useTranslation, RootState, useAppSelector } from '@/store';
import { MaxSlotBoostsCount } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/constants';
import { MenuItemContent, MenuItemText } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/styles/MenuAction.style';

type MenuState = {
    anchorEl: HTMLElement | null;
};

type Action =
    | { type: 'SET_ANCHOR_EL'; payload: HTMLElement | null }
    | { type: 'RESET' };

const initialState: MenuState = {
    anchorEl: null,
};

function reducer(state: MenuState, action: Action): MenuState {
    switch (action.type) {
        case 'SET_ANCHOR_EL':
            return { ...state, anchorEl: action.payload };
        default: //RESET state
            return initialState;
    }
}

const MenuAction: React.FC<
    {
        slotIndex: number;
        slot: Campaign['slots'][number];
        setEditingSlotIndex: React.Dispatch<React.SetStateAction<number | null>>;
    }
> = (
    {
        slotIndex,
        slot,
        setEditingSlotIndex
    }
) => {
        const { slotSelectionState: { mode } } = useAppSelector((state: RootState) => state.campaignEditorState);
        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl } = state;
        const openMenu = Boolean(anchorEl);
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const parentBoosts = useAppSelector((state: RootState) => state.campaignEditorState.parentCampaignEditorState.boosts);
        const boosts = parentBoosts.filter((boost) => boost.operator !== 'contains');
        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
            dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });

        const handleClose = () => dispatch({ type: 'RESET' }); //Default state

        return (
            <>
                <ActionMenu
                    menuItems={[
                        {
                            key: 'RenameSlot',
                            disabled: mode !== null,
                            onClick: () => {
                                if (mode === null) {
                                    setEditingSlotIndex(slotIndex);
                                    handleClose();
                                }
                            },
                            children: (
                                <Tooltip
                                    title={
                                        mode !== null
                                            ? translations.campaignEditor!.slotSelectionModeActiveTooltip
                                            : ''
                                    }
                                    placement='top'
                                >
                                    <MenuItemContent>
                                        <MenuItemText>{translations.campaignEditor!.renameSlotLabel}</MenuItemText>
                                        <Icons.DriveFileRenameOutline />
                                    </MenuItemContent>
                                </Tooltip>
                            ),
                        },
                        {
                            key: 'InheritBoostRules',
                            disabled: mode !== null || (slot.boosts.length + boosts.length) > MaxSlotBoostsCount,
                            onClick: () => {
                                if (mode === null && (slot.boosts.length + boosts.length) <= MaxSlotBoostsCount) {
                                    appDispatch(inheritSlotBoostRulesAction(slotIndex ?? 0));
                                    handleClose();
                                }
                            },
                            children: (
                                <Tooltip
                                    title={
                                        mode !== null
                                            ? translations.campaignEditor!.slotSelectionModeActiveTooltip
                                            : (slot.boosts.length + boosts.length) > MaxSlotBoostsCount
                                                ? translations.campaignEditor!.maxBoostRuleLimitReachedTooltip
                                                : ''
                                    }
                                    placement='top'
                                >
                                    <MenuItemContent>
                                        <MenuItemText>
                                            {translations.campaignEditor!.inheritBoostRulesLabel}
                                        </MenuItemText>
                                        <Icons.FileDownloadOutlined />
                                    </MenuItemContent>
                                </Tooltip>
                            ),
                        },
                    ]}
                    open={openMenu}
                    anchorEl={anchorEl}
                    onClose={handleClose}
                    onClickActionBtn={handleClick}
                />
            </>
        );
    };

export default MenuAction;
