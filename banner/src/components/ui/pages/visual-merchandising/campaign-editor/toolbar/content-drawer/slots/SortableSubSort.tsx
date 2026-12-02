import React, { useState } from 'react';
import { CSS } from '@dnd-kit/utilities';
import { Campaign } from '@/models/Campaign';
import { useSortable } from '@dnd-kit/sortable';
import { BoostsType } from '@/enums/boosts-type';
import Icons from '@/components/ui/common/elements/Icons';
import { getFieldStatsAction } from '@/store/fields/action';
import Box from '@/components/ui/common/elements/layout/Box';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import { BoostSortByOptions } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/constants';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction, setTabValidationStateAction } from '@/store/campaign-editor/action';
import { ActionsRow, Container, ContentBox, Count, Header, NoRuleCreated, OrderButton, SortingContainer, SortingOptionsContainer, SortingFieldContainer } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/styles/SortableSubSort.style';

const SortableSubSort: React.FC<
    {
        index: number;
        type: BoostsType;
        slotIndex: number;
        boost: Campaign['boosts'][0];
        subSortBoosts?: Campaign['boosts'];
        boostingBoosts?: Campaign['boosts'];
    }
> = (
    {
        type,
        index,
        slotIndex,
        boost,
        subSortBoosts,
        boostingBoosts
    }
) => {
        const {
            experimentLiveState,
            parentCampaignEditorState,
            childCampaignEditorFormState,
            currentCampaignIndex
        } = useAppSelector((state: RootState) => state.campaignEditorState);
        const { fieldMapByKeyName, fieldMapByKeyId, fieldStats, fields, beaconBoostFields } = useFields();
        const { translations } = useTranslation();
        const [orderChangeHover, setOrderChangeHover] = useState(false);
        const appDispatch = useAppDispatch();
        const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
        const slots = currentCampaign?.slots ?? [];
        const currentSlot = slots[slotIndex];

        // Show filters dropdown
        const filteredFields = (boost.beaconBoost ? beaconBoostFields : fields).filter((id) => {
            const field = fieldMapByKeyId[id];
            const isUtilized =
                field.searchable ||
                field.displayed ||
                field.faceted ||
                field.comparable ||
                field.sorted ||
                field.highlighted;

            if (!isUtilized) return false;

            const normalizedFieldName = field.name.toLowerCase().replace(/\s+/g, ' ').trim();
            const normalizedDisplayName = field.displayName.toLowerCase().replace(/\s+/g, ' ').trim();
            return (
                normalizedFieldName ||
                normalizedDisplayName
            );
        }).sort((a, b) => {
            const nameA = fieldMapByKeyId[a].name.toLowerCase().replace(/\s+/g, ' ').trim();
            const nameB = fieldMapByKeyId[b].name.toLowerCase().replace(/\s+/g, ' ').trim();
            return nameA.localeCompare(nameB);
        });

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
                case 'fieldsKeyChange':
                    newBoost = {
                        ...newBoost,
                        field: value.label ?? '',
                        operand: []
                    };
                    break;
                case 'removeBoost':
                    const currentBoostsAfterRemove = currentBoosts.filter((_, i) => i !== index);
                    const mergedBoosts = type === BoostsType.BOOSTS
                        ? [...currentBoostsAfterRemove, ...subSortBoosts || []]
                        : [...boostingBoosts || [], ...currentBoostsAfterRemove];
                    const updatedSlot = {
                        ...currentSlot,
                        boosts: mergedBoosts
                    };
                    const updatedSlots = slots.map((slot, i) => i === slotIndex ? updatedSlot : slot);
                    if (experimentLiveState !== 'EMPTY') {
                        await appDispatch(setChildCampaignEditorFormAction('SLOTS', { slots: updatedSlots }, true));
                    } else {
                        await appDispatch(setParentCampaignEditorFormStateAction('SLOTS', { slots: updatedSlots as any }, true));
                    }

                    const hasInvalidBoostsInAnySlot = updatedSlots.some(
                        slot =>
                            slot.boosts?.some(
                                boost => boost.operator === 'contains'
                                    || (['=', '!='].includes(boost.operator)
                                        ? !boost.operand?.length
                                        : !boost.field?.trim()
                                    )
                            ) ?? false
                    );
                    if (!hasInvalidBoostsInAnySlot) {
                        appDispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.SLOTS, false));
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

            const updatedSlot = {
                ...currentSlot,
                boosts: mergedBoosts
            };
            const updatedSlots = slots.map((slot, i) => i === slotIndex ? updatedSlot : slot);

            const hasInvalidBoostsInAnySlot = updatedSlots.some(
                slot =>
                    slot.boosts?.some(
                        boost => boost.operator === 'contains'
                            || (['=', '!='].includes(boost.operator)
                                ? !boost.operand?.length
                                : !boost.field?.trim()
                            )
                    ) ?? false
            );

            if (!hasInvalidBoostsInAnySlot) {
                appDispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.SLOTS, false));
            }

            if (experimentLiveState !== 'EMPTY') {
                await appDispatch(setChildCampaignEditorFormAction('SLOTS', { slots: updatedSlots }, true));
            } else {
                await appDispatch(setParentCampaignEditorFormStateAction('SLOTS', { slots: updatedSlots as any }, true));
            }

            if (action === 'sortingChange' || action === 'fieldsKeyChange') {
                if (!fieldStats[newBoost.field] && newBoost.field) {
                    appDispatch(getFieldStatsAction(newBoost.field));
                }
            }
        };

        const baseStyle = CSS.Transform.toString(transform) ?? '';
        const transformStyle = baseStyle.includes('scaleY(')
            ? baseStyle.replace(/scaleY\([^)]+\)/, 'scaleY(1)')
            : baseStyle;

        return (
            <Box
                ref={setNodeRef}
                style={
                    {
                        transform: transformStyle,
                        transition,
                    }
                }
                {...attributes}
            >
                <Container>
                    <Header>
                        <Box>
                            <Icons.DragIndicator {...listeners} sx={{ cursor: 'grab' }} />
                            <Count isBeaconBoostRule={beaconBoostFields.includes(fieldMapByKeyName?.[boost.field])}>{index + 1}</Count>
                            <Typography>{translations.campaignEditor!.boostRuleConfigurationsLabel}</Typography>
                        </Box>
                        <Icons.DoDisturbOnOutlined onClick={() => handleUpdateBoost('removeBoost', undefined)} />
                    </Header>
                    <ContentBox>
                        <SortingFieldContainer>
                            <Autocomplete
                                size="small"
                                disableClearable
                                fullWidth
                                value={{
                                    label: boost.field,
                                    id: boost.field || ''
                                }}
                                options={
                                    filteredFields.map((id) => ({
                                        label: fieldMapByKeyId[id].name,
                                        id: id
                                    }))
                                }
                                isOptionEqualToValue={(option, value) => option.label === value.label}
                                getOptionLabel={(option: any) => {
                                    if (boost.beaconBoost && typeof option === 'object') {
                                        const fieldId = fieldMapByKeyName?.[option.label];
                                        if (fieldId) {
                                            const dn = fieldMapByKeyId[fieldId]?.displayName;
                                            if (dn) return dn;
                                        }
                                    } else {
                                        const fieldId = fieldMapByKeyName?.[option.label];
                                        if (fieldId) {
                                            const dn = fieldMapByKeyId[fieldId]?.displayName;
                                            return dn
                                                ? `${option.label} (${dn})`
                                                : option.label;
                                        }
                                    }
                                    return typeof option === 'object' ? option.label : option;
                                }}
                                onChange={(_event, newValue) => handleUpdateBoost('fieldsKeyChange', newValue)}
                                renderTags={() => null}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        placeholder={translations.campaignEditor!.boostSelectvaluesPlaceholder}
                                        variant="outlined"
                                        fullWidth
                                    />
                                )}
                            />

                        </SortingFieldContainer>
                        <ActionsRow>
                            <SortingContainer>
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
                            </SortingOptionsContainer>
                        </ActionsRow>
                    </ContentBox>
                    {boost.field === '' &&
                        <NoRuleCreated>{translations.campaignEditor!.noRuleCreatedLabel}</NoRuleCreated>
                    }
                </Container>
            </Box>
        );
    };

export default SortableSubSort;
