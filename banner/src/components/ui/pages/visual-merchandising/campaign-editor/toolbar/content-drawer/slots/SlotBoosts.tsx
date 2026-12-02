import React from 'react';
import { Campaign } from '@/models/Campaign';
import { DragEndEvent } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { BoostsType } from '@/enums/boosts-type';
import Icons from '@/components/ui/common/elements/Icons';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import { useStableUniqueKeys } from '@/hooks/useStableUniqueKeys';
import DragAndDrop from '@/components/ui/common/drag-and-drop/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { MaxSlotBoostsCount } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/constants';
import { TieBreaking } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/TieBreaking';
import SortableBoost from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/SortableBoost';
import SortableSubSort from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/SortableSubSort';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction, setTabValidationStateAction } from '@/store/campaign-editor/action';
import { AddButtonBox, TieBreakingHeader, NoDataContainer, ErrorText, BoostSelect, BoostSelectLabelBox, BoostMenuLabel, BeaconBoostMenuContent, BeaconBoostMenuLabel, BeaconBoostBadge, ButtonTitleLabel, BoostMenuItem, DragDropBox, BoostRulesContainer } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/styles/SlotBoosts.style';

const SlotBoosts: React.FC<
    {
        slot: Campaign['slots'][0];
        index: number;
    }
> = (
    {
        slot,
        index: slotIndex
    }
) => {
        const {
            childCampaignEditorFormState,
            currentCampaignIndex,
            experimentLiveState,
            parentCampaignEditorState,
            slotSelectionState: { mode },
        } = useAppSelector((state: RootState) => state.campaignEditorState);
        const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
        const campaignSlots = currentCampaign.slots;
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const boostingBoosts = slot?.boosts?.filter((boost) => boost.direction === '') || [];
        const subSortBoosts = slot?.boosts?.filter((boost) => boost.direction !== '') || [];
        const boostKeys = useStableUniqueKeys(boostingBoosts);
        const subSortKeys = useStableUniqueKeys(subSortBoosts);

        const handleSubSortOrder = async (event: DragEndEvent) => {
            const { active, over } = event;
            if (active.id === over?.id) return;

            const updatedSubSorts = arrayMove(subSortBoosts, Number(active.id), Number(over?.id));
            const mergedBoosts = [...boostingBoosts, ...updatedSubSorts];

            const updatedSlots = campaignSlots.map((s, i) => {
                if (i !== slotIndex) return s;
                return {
                    ...s,
                    boosts: mergedBoosts
                };
            });

            if (experimentLiveState !== 'EMPTY') {
                appDispatch(setChildCampaignEditorFormAction('SLOTS', { slots: updatedSlots }, true));
            } else {
                appDispatch(setParentCampaignEditorFormStateAction('SLOTS', { slots: updatedSlots }, true));
            }
        };

        const handleBoostOrder = async (event: DragEndEvent) => {
            const { active, over } = event;
            if (active.id === over?.id) return;

            const updatedBoosts = arrayMove(boostingBoosts, Number(active.id), Number(over?.id));
            const mergedBoosts = [...updatedBoosts, ...subSortBoosts];

            const updatedSlots = campaignSlots.map((s, i) => {
                if (i !== slotIndex) return s;
                return {
                    ...s,
                    boosts: mergedBoosts
                };
            });

            if (experimentLiveState !== 'EMPTY') {
                appDispatch(setChildCampaignEditorFormAction('SLOTS', { slots: updatedSlots }, true));
            } else {
                appDispatch(setParentCampaignEditorFormStateAction('SLOTS', { slots: updatedSlots }, true));
            }
        };


        const handleAddNewBoost = (
            slotIndex: number,
            options?: {
                beaconBoost?: boolean;
                direction?: string;
                operator?: string;
            }
        ) => {
            const { beaconBoost, direction = '', operator = '=' } = options || {};

            // Live validation: user is moving on to another rule while an existing one is still incomplete
            const hasIncompleteBoost = campaignSlots[slotIndex]?.boosts?.some(
                boost => (['=', '!='].includes(boost.operator)
                    ? !boost.operand?.length
                    : !boost.field?.trim()
                )
            );
            if (hasIncompleteBoost) {
                appDispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.SLOTS, true));
            }
            const newBoost: Campaign['boosts'][number] = {
                direction,
                field: '',
                operand: [],
                operator,
                beaconBoost,
            };

            const updatedSlots = campaignSlots.map((slot, i) => {
                if (i !== slotIndex) return slot;
                return {
                    ...slot,
                    boosts: [...(slot.boosts || []), newBoost]
                };
            });

            if (experimentLiveState !== 'EMPTY') {
                appDispatch(setChildCampaignEditorFormAction('SLOTS', { slots: updatedSlots }, false));
            } else {
                appDispatch(setParentCampaignEditorFormStateAction('SLOTS', { slots: updatedSlots }, false));
            }
        };

        return (
            <>
                {['boost', 'subsort'].map((type, typeIndex) => {
                    const boostData = type === 'boost' ? boostingBoosts : subSortBoosts;

                    return (
                        <React.Fragment key={typeIndex}>
                            {type === 'subsort' && (
                                <TieBreakingHeader>
                                    <Typography>{translations.campaignEditor!.tieBreakingRuleLabel}</Typography>
                                </TieBreakingHeader>
                            )}
                            <BoostRulesContainer disabled={mode !== null}>
                                <DragAndDrop
                                    key={typeIndex}
                                    items={boostData.map((_, index) => ({ id: index.toString() }))}
                                    onDragEnd={(event: DragEndEvent) =>
                                        type === 'boost' ?
                                            handleBoostOrder(event) :
                                            handleSubSortOrder(event)
                                    }
                                    layout='list'
                                >
                                    <DragDropBox>
                                        {
                                            boostData.map((boost, boostIndex) =>
                                                type === 'boost'
                                                    ? (
                                                        <SortableBoost
                                                            boost={boost}
                                                            index={boostIndex}
                                                            slotIndex={slotIndex}
                                                            type={BoostsType.BOOSTS}
                                                            key={boostKeys[boostIndex]}
                                                            subSortBoosts={subSortBoosts}
                                                            boostingBoosts={boostingBoosts}
                                                        />
                                                    ) : (
                                                        <SortableSubSort
                                                            boost={boost}
                                                            index={boostIndex}
                                                            slotIndex={slotIndex}
                                                            type={BoostsType.SUB_SORT}
                                                            key={subSortKeys[boostIndex]}
                                                            subSortBoosts={subSortBoosts}
                                                            boostingBoosts={boostingBoosts}
                                                        />
                                                    )
                                            )
                                        }

                                    </DragDropBox>
                                </DragAndDrop>

                                {/* No Data */}
                                <NoDataContainer>
                                    {type === 'subsort' && subSortBoosts.length === 0 &&
                                        (<NoDataBox text={translations.campaignEditor!.noTieBreakingRulesLabel} />)
                                    }
                                    {type === 'boost' && boostingBoosts.length === 0 &&
                                        (<NoDataBox text={translations.campaignEditor!.noBoostsLabel} />)
                                    }
                                </NoDataContainer >

                                {/* Tie Breaking Section */}
                                {type === 'subsort' && <TieBreaking />}
                            </BoostRulesContainer>

                            {/* Add Boost, Performance & Tie-Breaking Rule */}
                            <AddButtonBox>
                                <BoostSelect
                                    size='small'
                                    fullWidth
                                    value=''
                                    displayEmpty
                                    disabled={mode !== null || slot.boosts.length >= MaxSlotBoostsCount}
                                    variant='outlined'
                                    IconComponent={() => null}
                                    renderValue={() => (
                                        <BoostSelectLabelBox>
                                            <ButtonTitleLabel>
                                                {type === 'boost'
                                                    ? translations.campaignEditor!.addRuleLabel :
                                                    translations.campaignEditor!.addTieBreakingRuleLabel
                                                }
                                            </ButtonTitleLabel>
                                            <Icons.KeyboardArrowDownOutlined />
                                        </BoostSelectLabelBox>
                                    )}
                                    onChange={(event: any) => {
                                        if (event.target.value === 'BOOST_RULE') {
                                            if (type === 'boost') {
                                                handleAddNewBoost(slotIndex, { direction: '', operator: '=' });
                                            } else {
                                                handleAddNewBoost(slotIndex, { direction: 'asc', operator: '' });
                                            }
                                        }
                                        if (event.target.value === 'BEACON_BOOST_RULE') {
                                            if (type === 'boost') {
                                                handleAddNewBoost(slotIndex, { beaconBoost: true, direction: '', operator: '=' });
                                            } else {
                                                handleAddNewBoost(slotIndex, { beaconBoost: true, direction: 'asc', operator: '' });
                                            }
                                        }
                                    }}
                                >
                                    <BoostMenuItem value='BOOST_RULE'>
                                        <BoostMenuLabel>
                                            {type === 'boost'
                                                ? translations.campaignEditor!.addBoostRuleLabel
                                                : translations.campaignEditor!.addTieBreakingRuleLabel
                                            }
                                        </BoostMenuLabel>
                                    </BoostMenuItem>

                                    <BoostMenuItem value='BEACON_BOOST_RULE'>
                                        <BeaconBoostMenuContent>
                                            <BeaconBoostMenuLabel>
                                                {type === 'boost'
                                                    ? translations.campaignEditor!.addPerformanceBoostRuleLabel
                                                    : translations.campaignEditor!.addPerformanceTieBreakingRuleLabel
                                                }
                                            </BeaconBoostMenuLabel>
                                            <BeaconBoostBadge>
                                                {translations.campaignEditor!.beaconRuleBatchLabel}
                                                <Icons.AutoGraphOutlined />
                                            </BeaconBoostBadge>
                                        </BeaconBoostMenuContent>
                                    </BoostMenuItem>
                                </BoostSelect>
                            </AddButtonBox>
                            {slot.boosts.length >= MaxSlotBoostsCount && <ErrorText>{translations.campaignEditor!.maxBoostsReachedLabel}</ErrorText>}
                        </React.Fragment>
                    );
                })}
            </>
        );
    };

export default SlotBoosts;
