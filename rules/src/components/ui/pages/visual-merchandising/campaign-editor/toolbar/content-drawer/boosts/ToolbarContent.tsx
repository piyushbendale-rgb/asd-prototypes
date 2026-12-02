import theme from '@/components/theme';
import React, { useReducer } from 'react';
import { DragEndEvent } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { BoostsType } from '@/enums/boosts-type';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import NoData from '@/components/ui/common/no-data-box/Index';
import { useStableUniqueKeys } from '@/hooks/useStableUniqueKeys';
import DragAndDrop from '@/components/ui/common/drag-and-drop/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import LockableWrapper from '@/components/ui/pages/visual-merchandising/campaign-editor/LockableWrapper';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction } from '@/store/campaign-editor/action';
import ResetToGlobal from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/ResetToGlobal';
import SortableBoost from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/SortableBoost';
import { TieBreaking } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/TieBreaking';
import { MAX_BOOSTS_COUNT } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/constants';
import SortableSubSort from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/SortableSubSort';
import AddBoostsSubSortForm from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/AddBoostsSubSort';
import { NoteBox, Boosts, Dialog, Divider, Section, SectionContent, SectionHeader, SectionSubtitle, SectionTitle, BeaconBoostMenuContent, BeaconBoostMenuLabel, BeaconBoostBadge, ButtonTitleLabel, BoostSelect, BoostSelectLabelBox, BoostMenuLabel } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/styles/ToolbarContent.style';

type ToolbarState = {
    tabValue: 'BOOST' | 'SUBSORT',
    openDialog: boolean,
    isBeaconBoostRule: boolean,
};

type Action =
    | { type: 'SET_TAB_VALUE'; payload: 'BOOST' | 'SUBSORT' }
    | { type: 'SET_OPEN_BOOST_DIALOG' }
    | { type: 'SET_OPEN_BEACON_BOOST_DIALOG' }
    | { type: 'SET_OPEN_SUBSORT_DIALOG' }
    | { type: 'SET_OPEN_SUBSORT_BEACON_BOOST_DIALOG' }
    | { type: 'RESET' };


const initialState: ToolbarState = {
    tabValue: 'BOOST',
    openDialog: false,
    isBeaconBoostRule: false,
};

function reducer(state: ToolbarState, action: Action): ToolbarState {
    switch (action.type) {
        case 'SET_TAB_VALUE':
            return { ...state, tabValue: action.payload };
        case 'SET_OPEN_BOOST_DIALOG':
            return { ...state, openDialog: true, tabValue: 'BOOST', isBeaconBoostRule: false };
        case 'SET_OPEN_SUBSORT_DIALOG':
            return { ...state, openDialog: true, tabValue: 'SUBSORT', isBeaconBoostRule: false };
        case 'SET_OPEN_BEACON_BOOST_DIALOG':
            return { ...state, openDialog: true, tabValue: 'BOOST', isBeaconBoostRule: true };
        case 'SET_OPEN_SUBSORT_BEACON_BOOST_DIALOG':
            return { ...state, openDialog: true, tabValue: 'SUBSORT', isBeaconBoostRule: true };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

const ToolbarContent: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const [state, dispatch] = useReducer(reducer, initialState);
    const { tabValue, openDialog } = state;
    const {
        childCampaignEditorFormState,
        currentCampaignIndex,
        uiLockState,
        experimentLiveState,
        parentCampaignEditorState,
        tabValidationState
    } = useAppSelector((state: RootState) => state.campaignEditorState);
    const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
    const activeTabValidation = experimentLiveState !== 'EMPTY'
        ? tabValidationState.childCampaigns[currentCampaignIndex]
        : tabValidationState.parentCampaign;
    const boostingBoosts = currentCampaign?.boosts.filter(boost => boost.direction === '');
    const subSortBoosts = currentCampaign?.boosts.filter(boost => boost.direction !== '');
    const boostsKeys = useStableUniqueKeys(currentCampaign?.boosts);
    const { firstGlobalCampaign } = useAppSelector((state: RootState) => state.campaignsState);
    const campaignsMap = useSyncExternalWindowStore('campaignsMap');

    // TODO: Implement when backend core API is ready. Only required fields should be sent to the API, similar to how hardsorts are handled for boost and subsort.

    const handleBoostOrder = async (event: DragEndEvent) => {
        const { active, over } = event;
        if (active.id === over?.id) return;

        const updatedBoosts = arrayMove(boostingBoosts, Number(active.id), Number(over?.id));
        const mergedBoosts = [...updatedBoosts, ...subSortBoosts];

        if (experimentLiveState !== 'EMPTY') {
            await appDispatch(setChildCampaignEditorFormAction('BOOSTS', { boosts: mergedBoosts }, true));
        } else {
            await appDispatch(setParentCampaignEditorFormStateAction('BOOSTS', { boosts: mergedBoosts }, true));
        }
    };

    const handleSubSortOrder = async (event: DragEndEvent) => {
        const { active, over } = event;
        if (active.id === over?.id) return;

        const updatedSubSorts = arrayMove(subSortBoosts, Number(active.id), Number(over?.id));
        const mergedBoosts = [...boostingBoosts, ...updatedSubSorts];

        if (experimentLiveState !== 'EMPTY') {
            await appDispatch(setChildCampaignEditorFormAction('BOOSTS', { boosts: mergedBoosts }, true));
        } else {
            await appDispatch(setParentCampaignEditorFormStateAction('BOOSTS', { boosts: mergedBoosts }, true));
        }
    };

    return (
        <LockableWrapper isLocked={uiLockState[CampaignEditorSettingsTypes.BOOSTS]}>
            <ResetToGlobal />
            {
                ['boost', 'subsort'].map((value, index) => {
                    const boostData = value === 'boost' ? boostingBoosts : subSortBoosts;
                    return (
                        <React.Fragment key={value}>
                            <Section>
                                <SectionHeader>
                                    <Box>
                                        <SectionTitle>
                                            {
                                                value === 'boost'
                                                    ? translations.campaignEditor!.boostsGroupingTitle
                                                    : translations.campaignEditor!.boostSubSortTitle
                                            }
                                        </SectionTitle>
                                        <SectionSubtitle>
                                            {
                                                value === 'boost'
                                                    ? translations.campaignEditor!.boostsGroupingSubTitle
                                                    : translations.campaignEditor!.boostSubSortSubTitle
                                            }
                                        </SectionSubtitle>
                                    </Box>
                                </SectionHeader>
                                {
                                    value === 'boost'
                                    && campaignsMap?.[firstGlobalCampaign ?? 0]?.boosts.length !== 0
                                    && parentCampaignEditorState.triggerType !== CampaignTriggerType.GLOBAL
                                    && (
                                        <Box>
                                            {
                                                currentCampaign?.boosts.length === 0
                                                && (
                                                    <NoteBox isError={activeTabValidation?.[CampaignEditorSettingsTypes.BOOSTS]}>
                                                        <Typography>{translations.campaignEditor!.boostEmptyNote}</Typography>
                                                    </NoteBox>
                                                )
                                            }
                                        </Box>
                                    )}
                                {
                                    value === 'boost'
                                    && activeTabValidation?.[CampaignEditorSettingsTypes.BOOSTS]
                                    && currentCampaign?.boosts.some(
                                        boost => ['=', '!=', 'contains'].includes(boost.operator) && !boost.operand.length
                                    )
                                    && (
                                        <NoteBox isError>
                                            <Typography>
                                                {translations.campaignEditor!.invalidBoostsNote}
                                            </Typography>
                                        </NoteBox>
                                    )
                                }
                                {
                                    value === 'boost'
                                    && activeTabValidation?.[CampaignEditorSettingsTypes.BOOSTS]
                                    && currentCampaign?.boosts.some((boost) => boost?.operator === 'contains' && !/[\p{L}\p{N}]/u.test(boost?.operand ?? ''))
                                    && (
                                        <NoteBox isError>
                                            <Typography>
                                                {translations.campaignEditor!.invalidContainsBoostsOperand}
                                            </Typography>
                                        </NoteBox>
                                    )
                                }
                                {
                                    value === 'boost'
                                    && activeTabValidation?.[CampaignEditorSettingsTypes.BOOSTS]
                                    && currentCampaign?.boosts.filter((boost) => boost?.operator === 'contains').length > 2
                                    && (
                                        <NoteBox isError>
                                            <Typography>
                                                {translations.campaignEditor!.invalidContainsBoostsNote}
                                            </Typography>
                                        </NoteBox>
                                    )
                                }
                                <SectionContent>
                                    {boostData.length > 0 ? (
                                        <DragAndDrop
                                            items={boostData.map((_, index) => ({ id: index.toString() }))}
                                            onDragEnd={(event: DragEndEvent) =>
                                                value === 'boost' ?
                                                    handleBoostOrder(event) :
                                                    handleSubSortOrder(event)
                                            }
                                            layout='list'
                                        >
                                            <Boosts>
                                                {
                                                    boostData.map((boost, index) =>
                                                        value === 'boost'
                                                            ? (
                                                                <SortableBoost
                                                                    key={boostsKeys[index]}
                                                                    boost={boost}
                                                                    index={index}
                                                                    type={BoostsType.BOOSTS}
                                                                    boostingBoosts={boostingBoosts}
                                                                    subSortBoosts={subSortBoosts}
                                                                />
                                                            ) : (
                                                                <SortableSubSort
                                                                    key={boostsKeys[index]}
                                                                    boost={boost}
                                                                    index={index}
                                                                    type={BoostsType.SUB_SORT}
                                                                    boostingBoosts={boostingBoosts}
                                                                    subSortBoosts={subSortBoosts}
                                                                />
                                                            )
                                                    )
                                                }

                                            </Boosts>
                                        </DragAndDrop>
                                    ) : (
                                        <NoData text={value === 'boost'
                                            ? translations.campaignEditor!.boostsNoBoostRulePlaceholder
                                            : translations.campaignEditor!.boostSubSortNoSubSortPlaceholder} />
                                    )
                                    }
                                    {value === 'subsort' && <TieBreaking />}
                                    {
                                        currentCampaign?.boosts.length < MAX_BOOSTS_COUNT
                                        && (
                                            <BoostSelect
                                                size='small'
                                                fullWidth
                                                value=''
                                                displayEmpty
                                                variant='outlined'
                                                IconComponent={() => null}
                                                renderValue={() => (
                                                    <BoostSelectLabelBox>
                                                        <ButtonTitleLabel>
                                                            {translations.campaignEditor!.addRuleDropDownLabel}
                                                        </ButtonTitleLabel>

                                                        <Icons.KeyboardArrowDownOutlined
                                                            style={{ color: theme.palette.athos.custom03 }}
                                                        />
                                                    </BoostSelectLabelBox>
                                                )}
                                                onChange={(event: any) => {
                                                    if (event.target.value === 'BOOST_RULE') {
                                                        value === 'boost'
                                                            ? dispatch({ type: 'SET_OPEN_BOOST_DIALOG' })
                                                            : dispatch({ type: 'SET_OPEN_SUBSORT_DIALOG' });
                                                    }

                                                    if (event.target.value === 'BEACON_BOOST_RULE') {
                                                        value === 'boost'
                                                            ? dispatch({ type: 'SET_OPEN_BEACON_BOOST_DIALOG' })
                                                            : dispatch({ type: 'SET_OPEN_SUBSORT_BEACON_BOOST_DIALOG' });
                                                    }
                                                }}
                                            >
                                                <MenuItem value='BOOST_RULE' sx={{ height: '48px' }}>
                                                    <BoostMenuLabel>
                                                        {
                                                            value === 'boost'
                                                                ? translations.campaignEditor!.boostAddBoostingRuleButtonLabel
                                                                : translations.campaignEditor!.boostSubSortAddSubSortButtonLabel
                                                        }
                                                    </BoostMenuLabel>
                                                </MenuItem>

                                                <MenuItem value='BEACON_BOOST_RULE' sx={{ height: '48px' }}>
                                                    <BeaconBoostMenuContent>
                                                        <BeaconBoostMenuLabel>
                                                            {
                                                                value === 'boost'
                                                                    ? translations.campaignEditor!.addBeaconBoostRuleButtonLabel
                                                                    : translations.campaignEditor!.addBeaconBoostTieBreakingRuleButtonLabel
                                                            }
                                                        </BeaconBoostMenuLabel>
                                                        <BeaconBoostBadge>
                                                            {translations.campaignEditor!.beaconRuleBatchLabel}
                                                            <Icons.AutoGraphOutlined />
                                                        </BeaconBoostBadge>
                                                    </BeaconBoostMenuContent>
                                                </MenuItem>
                                            </BoostSelect>
                                        )
                                    }
                                </SectionContent>
                            </Section>
                            {index === 0 && <Divider />}
                        </React.Fragment>
                    );
                }
                )
            }
            <Dialog
                open={openDialog}
                title={
                    tabValue === 'BOOST'
                        ? translations.campaignEditor!.boostAddBoostsDialogTitle
                        : translations.campaignEditor!.boostAddBoostsTieBreakingDialogTitle
                }

                onClose={() => dispatch({ type: 'RESET' })}
            >
                <AddBoostsSubSortForm
                    isBeaconBoostRule={state.isBeaconBoostRule}
                    tabValue={tabValue}
                    setOpenDialog={() => dispatch({ type: 'RESET' })}
                />
            </Dialog>
        </LockableWrapper>
    );
};

export default ToolbarContent;
