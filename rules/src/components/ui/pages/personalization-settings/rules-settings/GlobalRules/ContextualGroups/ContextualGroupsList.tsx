import theme from '@/components/theme';
import cloneDeep from 'lodash/cloneDeep';
import React, { useEffect, useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { DndContext, DragOverlay, DragStartEvent, pointerWithin } from '@dnd-kit/core';
import { ContextualGroup, ContextualGroupRule } from '@/models/PersonalizationSettingsContextualGroupings';
import { createOrUpdateContextualGroupingsAction } from '@/store/personalization-settings-contextual-groupings/action';
import DroppableBox from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/DroppableBox';
import DraggableChip from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/DraggableChip';
import AllContextualGroupsButton, { MAX_GROUPS_TO_SHOW } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/AllContextualGroupsButton';
import { GroupBox, GroupChip, GroupContainer, FlexContainer, RulesContainer, StyledChip, RulesGroupsContainer } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/styles/ContextualGroupsList.style';

const ContextualGroupsList: React.FC<
    {
        onDelete: (_groupIndex: number, _rule: ContextualGroupRule) => void
    }
> = (
    {
        onDelete
    }
) => {
        const { contextualGroupings, contextualGroupsCreated } = useAppSelector((state: RootState) => state.personalizationSettingsContextualGroupingsState);
        const [internalGroupState, setInternalGroupState] = useState<ContextualGroup[]>(contextualGroupings?.ruleGroups ?? []);
        const { translations } = useTranslation();
        const appDispatch = useAppDispatch();
        const [activeId, setActiveId] = useState<string>('');

        const getGroupName = (group: ContextualGroupRule[]) => {
            const ruleNames = group.map(r =>
                r.name.replace(/\s+/g, '-')
                    .replace(/-+/g, '-')
            );
            return ruleNames.join(' + ');
        };

        useEffect(() => {
            setInternalGroupState(contextualGroupings?.ruleGroups ?? []);
        }, [contextualGroupings]);

        const handleSubmit = async (reorderedGroups: ContextualGroupRule[][]) => {
            try {
                if (reorderedGroups && contextualGroupings) {
                    setInternalGroupState(reorderedGroups);
                    await appDispatch(createOrUpdateContextualGroupingsAction({
                        ...contextualGroupings,
                        ruleGroups: reorderedGroups
                    }));
                }
            } catch (error) {
                setInternalGroupState(contextualGroupings?.ruleGroups ?? []);
            }
        };

        const handleDragEnd = (event: any) => {
            const { active, over } = event;
            let groupIndex = active.id;
            const isInGroup = active.id.includes(',');
            if (isInGroup) {
                groupIndex = Number(active.id.split(',')[0]);
            }

            if (!over || +groupIndex === over.id || (!isInGroup && over.id === -1)) {
                return;
            }
            let clonedGroups = cloneDeep(internalGroupState ?? []);
            if (over.id === -1) {
                clonedGroups = addRuleToGroup(over.id, active.data.current, clonedGroups);
                clonedGroups = removeRuleFromGroup(groupIndex, active.data.current.name, clonedGroups);
            } else {
                clonedGroups = addRuleToGroup(over.id, active.data.current, clonedGroups);
                clonedGroups = removeRuleFromGroup(groupIndex, active.data.current.name, clonedGroups);
            }
            handleSubmit(clonedGroups);
        };

        const removeRuleFromGroup = (groupIndex: number, ruleName: string, ruleGroups: ContextualGroupRule[][]) => {
            if (!ruleGroups) return ruleGroups;
            const index = ruleGroups[groupIndex].findIndex((r) => r.name === ruleName);
            if (index !== -1) {
                ruleGroups[groupIndex].splice(index, 1);
                if (ruleGroups[groupIndex].length === 0) {
                    ruleGroups.splice(groupIndex, 1);
                }
            }
            return ruleGroups;
        };

        const addRuleToGroup = (groupIndex: number, rule: ContextualGroupRule, ruleGroups: ContextualGroupRule[][]) => {
            if (!ruleGroups) return ruleGroups;
            if (groupIndex === -1) {
                ruleGroups.push([rule]);
            } else {
                ruleGroups[groupIndex].push(rule);
            }
            return ruleGroups;
        };

        const handleDragStart = (event: DragStartEvent) => {
            setActiveId(event.active.data.current?.name as string);
        };

        return (
            <>
                <RulesGroupsContainer>
                    <Box>
                        <Typography>{translations.personalizationSettings!.globalRulesContextualGroupsRulesSectionTitle}</Typography>
                        <DndContext
                            collisionDetection={pointerWithin}
                            onDragEnd={handleDragEnd}
                            onDragStart={handleDragStart}
                        >
                            <DroppableBox id={-1}>
                                <RulesContainer>
                                    {internalGroupState.length > 0
                                        ? internalGroupState.map((rule, groupIndex) => {
                                            if (rule.length === 1) {
                                                const ruleObj = rule[0];
                                                return (
                                                    <DroppableBox id={groupIndex} key={ruleObj.name}>
                                                        <DraggableChip
                                                            id={groupIndex.toString()}
                                                            rule={ruleObj}
                                                            onDelete={() => onDelete(groupIndex, ruleObj)} />
                                                    </DroppableBox>
                                                );
                                            }
                                            const groupName = getGroupName(rule);
                                            return (
                                                <DroppableBox id={groupIndex} key={groupName}>
                                                    <GroupContainer>
                                                        <Typography fontSize={14} sx={{ marginBottom: '8px' }}>{groupName}</Typography>
                                                        <FlexContainer>
                                                            {
                                                                rule.map((ruleObj, ruleIndex) => (
                                                                    <DraggableChip
                                                                        id={groupIndex + ',' + ruleIndex}
                                                                        rule={ruleObj} key={ruleObj.name}
                                                                        onDelete={() => onDelete(groupIndex, ruleObj)} />
                                                                ))
                                                            }
                                                        </FlexContainer>
                                                    </GroupContainer>
                                                </DroppableBox>
                                            );
                                        }
                                        )
                                        : <Typography sx={{ fontSize: '12px', color: theme.palette.athos.custom02 }}>{translations.personalizationSettings!.noRulesCreatedLabel}</Typography>
                                    }
                                </RulesContainer>
                            </DroppableBox>
                            <DragOverlay>
                                {activeId
                                    ? (
                                        <Box
                                            sx={{
                                                transform: 'translate3d(0, 0, 0)',
                                            }}
                                        >
                                            <StyledChip
                                                key={activeId}
                                                label={
                                                    <Box sx={{ color: 'red', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                        <Icons.DragIndicator sx={{ cursor: 'grab' }} />
                                                        {activeId}
                                                    </Box>
                                                }
                                                title={activeId}
                                                deleteIcon={<Icons.Close />}
                                                size='small'
                                                sx={{
                                                    // width: '150px',
                                                    height: '25px',
                                                }}
                                            />
                                        </Box>
                                    )
                                    : null
                                }
                            </DragOverlay>
                        </DndContext>
                    </Box>
                    {contextualGroupsCreated.length > 0 && (
                        <GroupBox>
                            <Typography>
                                {translations.personalizationSettings!.globalRulesContextualGroupsGroupsCreatedSectionTitle}
                            </Typography>
                            <Box>
                                {contextualGroupsCreated.slice(0, MAX_GROUPS_TO_SHOW).map((group, index) => (
                                    <GroupChip key={index}>
                                        <Typography fontSize={14}>{group}</Typography>
                                    </GroupChip>
                                ))}
                                <AllContextualGroupsButton groups={contextualGroupsCreated} />
                            </Box>
                        </GroupBox>
                    )}
                </RulesGroupsContainer>
            </>
        );
    };

export default ContextualGroupsList;
