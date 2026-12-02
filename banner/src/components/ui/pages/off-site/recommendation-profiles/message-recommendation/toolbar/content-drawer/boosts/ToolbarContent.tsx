import React from 'react';
import { useFormikContext } from 'formik';
import { DragEndEvent } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { BoostsType } from '@/enums/boosts-type';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { BoostRule } from '@/models/EmailRecommendationProfiles';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import { useStableUniqueKeys } from '@/hooks/useStableUniqueKeys';
import DragAndDrop from '@/components/ui/common/drag-and-drop/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { getRecommendedProductsAction } from '@/store/email-recommendation-products/action';
import { MAX_BOOSTS_COUNT } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/constants';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import SortableBoost from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/boosts/SortableBoost';
import { TieBreaking } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/boosts/TieBreaking';
import SortableSubSort from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/boosts/SortableSubSort';
import { AddButtonBox, BeaconBoostBadge, BeaconBoostMenuContent, BeaconBoostMenuLabel, BoostMenuItem, BoostMenuLabel, BoostRulesContainer, BoostSelect, BoostSelectLabelBox, ButtonTitleLabel, Divider, DragDropBox, ErrorText, NoDataContainer, NoteBox, SectionHeader, SectionHeaderSubtitle, SectionHeaderTitle } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/boosts/styles/ToolbarContent.style';

const ToolbarContent: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { values, setFieldValue, errors, touched, setTouched } = useFormikContext<FormData>();
    const subSortBoosts = (values.boost?.rules || []).filter(boost => boost.direction && boost.direction !== '');
    const boostingBoosts = (values.boost?.rules || []).filter(boost => !boost.direction || boost.direction === '');
    const boostKeys = useStableUniqueKeys(boostingBoosts);
    const subSortKeys = useStableUniqueKeys(subSortBoosts);

    const updateBoostRulesTouched = async (nextRulesTouched: any[]) => {
        await setTouched({
            ...touched,
            boost: {
                ...touched.boost,
                rules: nextRulesTouched,
            },
        }, false);
    };

    const hasInvalidBoostRules = values.boost?.rules?.some((_, i) =>
        touched.boost?.rules?.[i]?.field &&
        errors.boost?.rules?.[i]
    );

    const handleBoostOrder = async (event: DragEndEvent) => {
        const { active, over } = event;
        if (active.id === over?.id) return;
        const updatedBoosts = arrayMove(boostingBoosts, Number(active.id), Number(over?.id));
        const mergedBoosts = [...updatedBoosts, ...subSortBoosts];
        await setFieldValue('boost.rules', mergedBoosts);
        const currentTouchedRules = Array.isArray(touched.boost?.rules) ? touched.boost.rules : [];
        const currentBoostTouched = currentTouchedRules.slice(0, boostingBoosts.length);
        const currentSubSortTouched = currentTouchedRules.slice(boostingBoosts.length);
        const updatedBoostTouched = arrayMove(currentBoostTouched, Number(active.id), Number(over?.id));
        await updateBoostRulesTouched([...updatedBoostTouched, ...currentSubSortTouched]);
        refreshPreview(mergedBoosts);
    };

    const handleSubSortOrder = async (event: DragEndEvent) => {
        const { active, over } = event;
        if (active.id === over?.id) return;
        const updatedSubSorts = arrayMove(subSortBoosts, Number(active.id), Number(over?.id));
        const mergedBoosts = [...boostingBoosts, ...updatedSubSorts];
        await setFieldValue('boost.rules', mergedBoosts);
        const currentTouchedRules = Array.isArray(touched.boost?.rules) ? touched.boost.rules : [];
        const currentBoostTouched = currentTouchedRules.slice(0, boostingBoosts.length);
        const currentSubSortTouched = currentTouchedRules.slice(boostingBoosts.length);
        const updatedSubSortTouched = arrayMove(currentSubSortTouched, Number(active.id), Number(over?.id));
        await updateBoostRulesTouched([...currentBoostTouched, ...updatedSubSortTouched]);
        refreshPreview(mergedBoosts);
    };

    const refreshPreview = (mergedBoosts: BoostRule[]) => {
        appDispatch(getRecommendedProductsAction({ ...values, boost: { rules: mergedBoosts } }));
    };

    const handleAddNewBoost = async (
        {
            beaconBoost = false,
            direction = '',
            operator = '=',
        }: Partial<Pick<BoostRule, 'beaconBoost' | 'direction' | 'operator'>> = {}) => {

        await setFieldValue('boost.rules', [
            ...(values.boost?.rules ?? []),
            {
                direction,
                field: '',
                operand: [],
                operator,
                beaconBoost,
            },
        ]);

        const currentTouchedRules = Array.isArray(touched.boost?.rules) ? touched.boost.rules : [];
        await updateBoostRulesTouched([...currentTouchedRules, {}]);
    };

    const sections = ['boost', 'subsort'];

    return (
        <>
            {hasInvalidBoostRules && (
                <Box sx={{ px: 2, pt: 2 }}>
                    <NoteBox>
                        <Typography>
                            {translations.marketingAutomation!.invalidBoostsNote}
                        </Typography>
                    </NoteBox>
                </Box>
            )}
            {sections.map((type, typeIndex) => {
                const boostData = type === 'boost' ? boostingBoosts : subSortBoosts;

                return (
                    <React.Fragment key={typeIndex}>
                        <SectionHeader>
                            <SectionHeaderTitle>
                                {type === 'boost'
                                    ? translations.marketingAutomation!.boostsGroupingTitle
                                    : translations.marketingAutomation!.boostSubSortTitle
                                }
                            </SectionHeaderTitle>
                            <SectionHeaderSubtitle>
                                {type === 'boost'
                                    ? translations.marketingAutomation!.boostsGroupingSubTitle
                                    : translations.marketingAutomation!.boostSubSortSubTitle
                                }
                            </SectionHeaderSubtitle>
                        </SectionHeader>
                        <BoostRulesContainer >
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
                                                        type={BoostsType.BOOSTS}
                                                        key={boostKeys[boostIndex]}
                                                        subSortBoosts={subSortBoosts}
                                                        boostingBoosts={boostingBoosts}
                                                    />
                                                ) : (
                                                    <SortableSubSort
                                                        boost={boost}
                                                        index={boostIndex}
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

                            <NoDataContainer>
                                {type === 'subsort' && subSortBoosts.length === 0 &&
                                    (<NoDataBox text={translations.marketingAutomation!.boostSubSortNoSubSortPlaceholder} />)
                                }
                                {type === 'boost' && boostingBoosts.length === 0 &&
                                    (<NoDataBox text={translations.marketingAutomation!.boostsNoBoostRulePlaceholder} />)
                                }
                            </NoDataContainer >

                            {type === 'subsort' && <TieBreaking />}
                        </BoostRulesContainer>

                        <AddButtonBox>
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
                                            {type === 'boost'
                                                ? translations.marketingAutomation!.boostAddBoostingRuleButtonLabel :
                                                translations.marketingAutomation!.boostSubSortAddSubSortButtonLabel
                                            }
                                        </ButtonTitleLabel>
                                        <Icons.KeyboardArrowDownOutlined />
                                    </BoostSelectLabelBox>
                                )}
                                onChange={(event: any) => {
                                    if (event.target.value === 'BOOST_RULE') {
                                        if (type === 'boost') {
                                            handleAddNewBoost({ direction: '', operator: '=' });
                                        } else {
                                            handleAddNewBoost({ direction: 'asc', operator: '' });
                                        }
                                    }
                                    if (event.target.value === 'BEACON_BOOST_RULE') {
                                        if (type === 'boost') {
                                            handleAddNewBoost({ beaconBoost: true, direction: '', operator: '=' });
                                        } else {
                                            handleAddNewBoost({ beaconBoost: true, direction: 'asc', operator: '' });
                                        }
                                    }
                                }}
                            >
                                <BoostMenuItem value='BOOST_RULE'>
                                    <BoostMenuLabel>
                                        {type === 'boost'
                                            ? translations.marketingAutomation!.boostAddBoostingRuleButtonLabel
                                            : translations.marketingAutomation!.boostSubSortAddSubSortButtonLabel
                                        }
                                    </BoostMenuLabel>
                                </BoostMenuItem>

                                <BoostMenuItem value='BEACON_BOOST_RULE'>
                                    <BeaconBoostMenuContent>
                                        <BeaconBoostMenuLabel>
                                            {type === 'boost'
                                                ? translations.marketingAutomation!.addPerformanceBoostRuleLabel
                                                : translations.marketingAutomation!.addPerformanceTieBreakingRuleLabel
                                            }
                                        </BeaconBoostMenuLabel>
                                        <BeaconBoostBadge>
                                            {translations.marketingAutomation!.beaconRuleBatchLabel}
                                            <Icons.AutoGraphOutlined />
                                        </BeaconBoostBadge>
                                    </BeaconBoostMenuContent>
                                </BoostMenuItem>
                            </BoostSelect>
                        </AddButtonBox>
                        {(values.boost?.rules?.length || 0) >= MAX_BOOSTS_COUNT && <ErrorText>{translations.marketingAutomation!.maxBoostsReachedLabel}</ErrorText>}
                        {typeIndex === 0 && <Divider />}
                    </React.Fragment>
                );
            })}
        </>
    );
};

export default ToolbarContent;
