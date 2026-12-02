import React from 'react';
import { useFormikContext } from 'formik';
import { DragEndEvent } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { BoostsType } from '@/enums/boosts-type';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { BoostRule } from '@/models/SiteRecommendationProfiles';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import { useStableUniqueKeys } from '@/hooks/useStableUniqueKeys';
import DragAndDrop from '@/components/ui/common/drag-and-drop/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { useAppDispatch, useTranslation, useAppSelector, RootState } from '@/store';
import { MAX_BOOSTS_COUNT } from '@/components/ui/pages/on-site/recommendation-profiles/constants';
import { FormData } from '@/components/ui/pages/on-site/recommendation-profiles/RecommendationForm';
import { getProductListAction, getRecommendedProductsAction } from '@/store/site-recommendation-products/action';
import { TieBreaking } from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/sorts/TieBreaking';
import SortableSubSort from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/sorts/SortableSubSort';
import { AddButtonBox, BeaconBoostBadge, BeaconBoostMenuContent, BeaconBoostMenuLabel, BoostMenuItem, BoostMenuLabel, BoostRulesContainer, BoostSelect, BoostSelectLabelBox, ButtonTitleLabel, DragDropBox, ErrorText, NoDataContainer, NoteBox } from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/sorts/styles/ToolbarContent.style';

const ToolbarContent: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { values, setFieldValue, errors, touched, setTouched } = useFormikContext<FormData>();
    const { customDynamicSearchValue } = useAppSelector((state: RootState) => state.siteRecommendationEditorState);
    const subSortBoosts = (values.boost?.rules || []).filter(boost => boost.direction && boost.direction !== '');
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

    const handleSubSortOrder = async (event: DragEndEvent) => {
        const { active, over } = event;
        if (active.id === over?.id) return;
        const updatedSubSorts = arrayMove(subSortBoosts, Number(active.id), Number(over?.id));
        const boostingBoosts = (values.boost?.rules || []).filter(boost => !boost.direction || boost.direction === '');
        const mergedBoosts = [...boostingBoosts, ...updatedSubSorts];
        await setFieldValue('boost.rules', mergedBoosts);
        const currentTouchedRules = Array.isArray(touched.boost?.rules) ? touched.boost.rules : [];
        const currentBoostTouched = currentTouchedRules.slice(0, boostingBoosts.length);
        const currentSubSortTouched = currentTouchedRules.slice(boostingBoosts.length);
        const updatedSubSortTouched = arrayMove(currentSubSortTouched, Number(active.id), Number(over?.id));
        await updateBoostRulesTouched([...currentBoostTouched, ...updatedSubSortTouched]);
        refreshPreview();
    };

    const refreshPreview = () => {
        if (values.customType === 'dynamic') {
            appDispatch(getProductListAction(values.customType === 'dynamic', {
                q: customDynamicSearchValue,
                filter: values.filter || {},
                boost: values.boost || {}
            }));
        }
        else {
            appDispatch(getRecommendedProductsAction({ ...values }));
        }
    };

    const handleAddNewBoost = async ({
        beaconBoost = false,
        direction = 'asc',
        operator = '',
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

    return (
        <>
            {hasInvalidBoostRules && (
                <Box sx={{ px: 2, pt: 2 }}>
                    <NoteBox>
                        <Typography>
                            {translations.recommendationProfiles!.invalidBoostsNote}
                        </Typography>
                    </NoteBox>
                </Box>
            )}
            <BoostRulesContainer>
                <DragAndDrop
                    items={subSortBoosts.map((_, index) => ({ id: index.toString() }))}
                    onDragEnd={handleSubSortOrder}
                    layout='list'
                >
                    <DragDropBox>
                        {subSortBoosts.map((boost, boostIndex) => (
                            <SortableSubSort
                                boost={boost}
                                index={boostIndex}
                                type={BoostsType.SUB_SORT}
                                key={subSortKeys[boostIndex]}
                                subSortBoosts={subSortBoosts}
                                boostingBoosts={(values.boost?.rules || []).filter(boost => !boost.direction || boost.direction === '')}
                            />
                        ))}
                    </DragDropBox>
                </DragAndDrop>

                <NoDataContainer>
                    {subSortBoosts.length === 0 &&
                        (<NoDataBox text={translations.recommendationProfiles!.boostSubSortNoSubSortPlaceholder} />)
                    }
                </NoDataContainer>

                <TieBreaking />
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
                                {translations.recommendationProfiles!.boostSubSortAddSubSortButtonLabel}
                            </ButtonTitleLabel>
                            <Icons.KeyboardArrowDownOutlined />
                        </BoostSelectLabelBox>
                    )}
                    onChange={(event: any) => {
                        if (event.target.value === 'BOOST_RULE') {
                            handleAddNewBoost({ direction: 'asc', operator: '' });
                        }
                        if (event.target.value === 'BEACON_BOOST_RULE') {
                            handleAddNewBoost({ beaconBoost: true, direction: 'asc', operator: '' });
                        }
                    }}
                >
                    <BoostMenuItem value='BOOST_RULE'>
                        <BoostMenuLabel>
                            {translations.recommendationProfiles!.boostSubSortAddSubSortButtonLabel}
                        </BoostMenuLabel>
                    </BoostMenuItem>

                    <BoostMenuItem value='BEACON_BOOST_RULE'>
                        <BeaconBoostMenuContent>
                            <BeaconBoostMenuLabel>
                                {translations.recommendationProfiles!.addPerformanceTieBreakingRuleLabel}
                            </BeaconBoostMenuLabel>
                            <BeaconBoostBadge>
                                {translations.recommendationProfiles!.beaconRuleBatchLabel}
                                <Icons.AutoGraphOutlined />
                            </BeaconBoostBadge>
                        </BeaconBoostMenuContent>
                    </BoostMenuItem>
                </BoostSelect>
            </AddButtonBox>
            {(values.boost?.rules?.length || 0) >= MAX_BOOSTS_COUNT && <ErrorText>{translations.recommendationProfiles!.maxBoostsReachedLabel}</ErrorText>}
        </>
    );
};

export default ToolbarContent;
