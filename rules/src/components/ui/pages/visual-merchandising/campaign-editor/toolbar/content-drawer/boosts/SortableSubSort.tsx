import theme from '@/components/theme';
import React, { useState } from 'react';
import { MenuItem } from '@mui/material';
import { CSS } from '@dnd-kit/utilities';
import { Campaign } from '@/models/Campaign';
import { useSortable } from '@dnd-kit/sortable';
import { BoostsType } from '@/enums/boosts-type';
import Icons from '@/components/ui/common/elements/Icons';
import { getFieldStatsAction } from '@/store/fields/action';
import Box from '@/components/ui/common/elements/layout/Box';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import { BoostSortByOptions } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/constants';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction, setTabValidationStateAction } from '@/store/campaign-editor/action';
import { Count, DragTitle, OrderButton, SortingContainer, SortingOptionsContainer } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/styles/SortedItem.style';

const SortableSubSort: React.FC<
    {
        boost: Campaign['boosts'][0];
        index: number;
        type: BoostsType;
        subSortBoosts?: Campaign['boosts']
        boostingBoosts?: Campaign['boosts']
    }
> = (
    {
        type,
        boost,
        index,
        subSortBoosts,
        boostingBoosts
    }
) => {
        const { fieldMapByKeyName, fieldMapByKeyId, fieldStats, beaconBoostFields } = useFields();
        const { experimentLiveState, parentCampaignEditorState } = useAppSelector((state: RootState) => state.campaignEditorState);
        const { firstGlobalCampaign } = useAppSelector((state: RootState) => state.campaignsState);
        const campaignsMap = useSyncExternalWindowStore('campaignsMap');
        const { translations } = useTranslation();
        const appDispatch = useAppDispatch();
        const [orderChangeHover, setOrderChangeHover] = useState(false);

        const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
            id: `${index}`,
            transition: {
                duration: 500,
                easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
            },
            animateLayoutChanges: () => false,
        });

        const handleUpdateBoost = async (action: string, value?: any) => {
            const currentBoosts = type === BoostsType.BOOSTS ? (boostingBoosts || []) : (subSortBoosts || []);
            let newBoost = { ...currentBoosts[index] };

            switch (action) {
                case 'sortingChange':
                    newBoost = {
                        ...newBoost,
                        operator: value ?? '',
                        operand: value === '<' || value === '>' ? 0 : [],
                        direction: value === '' ? 'asc' : ''
                    };
                    break;
                case 'removeBoost':
                    const currentBoostsAfterRemove = currentBoosts.filter((_, i) => i !== index);
                    const mergedBoosts = type === BoostsType.BOOSTS
                        ? [...currentBoostsAfterRemove, ...subSortBoosts || []]
                        : [...boostingBoosts || [], ...currentBoostsAfterRemove];
                    if (experimentLiveState !== 'EMPTY') {
                        await appDispatch(setChildCampaignEditorFormAction('BOOSTS', { boosts: mergedBoosts }, true));
                    } else {
                        await appDispatch(setParentCampaignEditorFormStateAction('BOOSTS', { boosts: mergedBoosts }, true));
                    }

                    // If its not a global Campaign & currentBoost rules are empty then trigger warning
                    if (
                        parentCampaignEditorState?.triggerType !== CampaignTriggerType.GLOBAL
                        && (campaignsMap?.[firstGlobalCampaign ?? 0]?.boosts?.length ?? 0) > 0
                        && experimentLiveState === 'EMPTY'
                    ) {
                        appDispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.BOOSTS, mergedBoosts.length === 0));
                    }

                    return;
                case 'orderChange':
                    newBoost.direction = newBoost.direction === 'asc' ? 'desc' : 'asc';
                    break;
                default:
                    return;
            }

            currentBoosts[index] = newBoost;

            const mergedBoosts = type === BoostsType.SUB_SORT && newBoost.direction === ''
                ? [
                    ...(boostingBoosts || []),
                    newBoost,
                    ...currentBoosts.filter((_, i) => i !== index),
                ]
                : [
                    ...(boostingBoosts || []),
                    ...currentBoosts,
                ];

            if (experimentLiveState !== 'EMPTY') {
                await appDispatch(setChildCampaignEditorFormAction('BOOSTS', { boosts: mergedBoosts }, true));
            } else {
                await appDispatch(setParentCampaignEditorFormStateAction('BOOSTS', { boosts: mergedBoosts }, true));
            }

            if (action === 'sortingChange') {
                if (!fieldStats[boost.field]) return;
                await appDispatch(getFieldStatsAction(boost.field));
            }
        };

        return (
            <Box
                ref={setNodeRef}
                style={
                    {
                        transform: CSS.Transform.toString(transform),
                        transition,
                    }
                }
                {...attributes}
            >
                <DragTitle>
                    {type === BoostsType.SUB_SORT && <Count isBeaconBoostRule={beaconBoostFields.includes(fieldMapByKeyName?.[boost.field])}>{index + 1}</Count>}
                    <Typography>{fieldMapByKeyId[fieldMapByKeyName?.[boost.field]]?.displayName || boost.field}</Typography>
                </DragTitle>
                <Icons.DragIndicator {...listeners} sx={{ cursor: 'grab' }} />
                <SortingContainer type={type}>
                    <StandardSelect
                        size='small'
                        displayEmpty
                        value={boost.operator}
                        onChange={(event) => handleUpdateBoost('sortingChange', event.target.value)}
                    >
                        {
                            Object.entries(BoostSortByOptions)
                                .filter(([operator]) => {
                                    if (['<', '>'].includes(operator))
                                        return ['integer', 'float'].includes(fieldMapByKeyId[fieldMapByKeyName?.[boost.field]]?.type);
                                    return true;
                                })
                                .map(([operator, option]) => (
                                    <MenuItem key={operator} value={operator}>
                                        {translations.campaignEditor![`boostsottoption-option-${option}`]}
                                    </MenuItem>
                                ))
                        }
                    </StandardSelect>
                </SortingContainer>

                <SortingOptionsContainer direction={boost.direction}>
                    <Icons.ArrowRight sx={{ mt: '8px' }} />
                    {
                        type === BoostsType.SUB_SORT
                        && (
                            <OrderButton
                                variant='outlined'
                                onClick={() => handleUpdateBoost('orderChange')}
                                endIcon={orderChangeHover ? <Icons.Autorenew /> : <Icons.Sort />}
                                onMouseEnter={() => setOrderChangeHover(true)}
                                onMouseLeave={() => setOrderChangeHover(false)}
                            >
                                {translations.campaignEditor![`boostsottoption-option-${boost.direction}`]}
                            </OrderButton>
                        )
                    }
                    <IconButton
                        icon='RemoveCircleOutline'
                        sx={{ svg: { fill: theme.palette.red.dark2 } }}
                        onClick={() => handleUpdateBoost('removeBoost')} />
                </SortingOptionsContainer>
            </Box>
        );
    };

export default SortableSubSort;
