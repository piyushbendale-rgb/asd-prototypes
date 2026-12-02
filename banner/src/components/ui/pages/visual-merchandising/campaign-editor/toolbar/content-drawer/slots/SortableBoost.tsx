import React, { useState } from 'react';
import { CSS } from '@dnd-kit/utilities';
import { Campaign } from '@/models/Campaign';
import { InputAdornment } from '@mui/material';
import { useSortable } from '@dnd-kit/sortable';
import { BoostsType } from '@/enums/boosts-type';
import { BoostSortByOptions } from '../boosts/constants';
import Icons from '@/components/ui/common/elements/Icons';
import { getFieldStatsAction } from '@/store/fields/action';
import Box from '@/components/ui/common/elements/layout/Box';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction, setTabValidationStateAction } from '@/store/campaign-editor/action';
import { Chip, ChipContainer, ChipWrapper, Container, ContentBox, Count, Header, NoDataContainer, SortingContainer, SortingOptionsContainer, NoRuleCreated } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/styles/SortableBoost.style';

const SortableBoost: React.FC<
    {
        boost: Campaign['boosts'][0];
        index: number;
        type: BoostsType;
        slotIndex: number;
        subSortBoosts?: Campaign['boosts'];
        boostingBoosts?: Campaign['boosts'];
    }
> = (
    {
        boost,
        index,
        type,
        slotIndex,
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

        const [operandInput, setOperandInput] = useState(boost.operand?.toString() ?? '0');
        const { fieldMapByKeyName, fieldMapByKeyId, fieldStats, fields, beaconBoostFields } = useFields();
        const { translations } = useTranslation();
        const appDispatch = useAppDispatch();
        const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
        const slots = currentCampaign?.slots ?? [];
        const currentSlot = slots[slotIndex];

        const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
            id: `${index}`,
            transition: {
                duration: 500,
                easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
            },
            animateLayoutChanges: () => false,
        });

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

        const handleUpdateBoost = async (action: string, value?: any) => {
            const currentBoosts = boostingBoosts || [];
            let newBoost = { ...currentBoosts[index] };

            switch (action) {
                case 'sortingChange':
                    newBoost = {
                        ...newBoost,
                        operator: value ?? '',
                        operand: value === '<' || value === '>' ? 0 : value === 'contains' ? '' : [],
                        direction: value === '' ? 'asc' : ''
                    };
                    setOperandInput(newBoost.operand?.toString());
                    break;
                case 'fieldsKeyChange':
                    newBoost = {
                        ...newBoost,
                        field: value.label ?? '',
                        operator: '=',
                        operand: []
                    };
                    break;
                case 'fieldsChange':
                    const updatedOperands = value.map((operand: { label: string; id: number }) => operand.label);
                    newBoost = {
                        ...newBoost,
                        operand: updatedOperands
                    };
                    break;
                case 'operandChange':
                    newBoost = {
                        ...newBoost,
                        operand: value ?? 0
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
                    const updatedSlots = slots.map((slot, i) =>
                        i === slotIndex ? updatedSlot : slot
                    );

                    if (experimentLiveState !== 'EMPTY') {
                        await appDispatch(setChildCampaignEditorFormAction('SLOTS', { slots: updatedSlots }, true));
                    } else {
                        await appDispatch(setParentCampaignEditorFormStateAction('SLOTS', { slots: updatedSlots }, true));
                    }

                    const hasInvalidBoostsInAnySlot = updatedSlots.some(
                        slot =>
                            slot.boosts?.some(
                                boost =>
                                    boost.operator === 'contains' ||
                                    (['=', '!='].includes(boost.operator)
                                        ? !boost.operand?.length
                                        : !boost.field?.trim()
                                    )
                            ) ?? false
                    );
                    if (!hasInvalidBoostsInAnySlot) {
                        appDispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.SLOTS, false));
                    }

                    return;
                default:
                    return;
            }

            const previousBoost = currentBoosts[index];
            currentBoosts[index] = newBoost;

            const mergedBoosts = type === BoostsType.BOOSTS && newBoost.direction !== ''
                ? [
                    ...currentBoosts.filter((_, i) => i !== index),
                    ...(subSortBoosts || []),
                    newBoost
                ]
                : [
                    ...currentBoosts,
                    ...(subSortBoosts || [])
                ];

            const updatedSlot = {
                ...currentSlot,
                boosts: mergedBoosts
            };
            const updatedSlots = slots.map((slot, i) =>
                i === slotIndex ? updatedSlot : slot
            );

            // `contains` is not supported in slots, so any slot using it is invalid regardless of its value
            const hasContainsInAnySlot = updatedSlots.some(slot => slot.boosts?.some(boost => boost.operator === 'contains'));
            const hasInvalidBoostsInAnySlot = hasContainsInAnySlot || updatedSlots.some(
                slot =>
                    slot.boosts?.some(
                        boost => (['=', '!='].includes(boost.operator)
                            ? !boost.operand?.length
                            : !boost.field?.trim()
                        )
                    ) ?? false
            );

            const clearedOperand = ['fieldsChange', 'operandChange'].includes(action)
                && previousBoost.operand?.length > 0
                && !newBoost.operand?.length;

            if (!hasInvalidBoostsInAnySlot) {
                appDispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.SLOTS, false));
            } else if (hasContainsInAnySlot || clearedOperand) {
                // Live validation: turn the slots tab red right away instead of waiting for save
                appDispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.SLOTS, true));
            }

            if (experimentLiveState !== 'EMPTY') {
                await appDispatch(setChildCampaignEditorFormAction('SLOTS', { slots: updatedSlots }, !hasInvalidBoostsInAnySlot));
            } else {
                await appDispatch(setParentCampaignEditorFormStateAction('SLOTS', { slots: updatedSlots }, !hasInvalidBoostsInAnySlot));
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
                        <Icons.DoDisturbOnOutlined onClick={() => handleUpdateBoost('removeBoost')} />
                    </Header>

                    <ContentBox>
                        <SortingContainer>
                            <Autocomplete
                                size="small"
                                disableClearable
                                value={{
                                    label: boost.field,
                                    id: boost.field || '',
                                }}
                                options={
                                    filteredFields.map((id) => ({
                                        label: fieldMapByKeyId[id].name,
                                        id: id,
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
                                            else if (operator === 'contains')
                                                return ['string'].includes(fieldMapByKeyId[fieldMapByKeyName?.[boost.field]]?.type);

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

                        <SortingOptionsContainer>
                            {
                                type === BoostsType.BOOSTS
                                && (boost.operator === 'contains'
                                    ? (
                                        <TextField
                                            fullWidth
                                            size='small'
                                            variant='outlined'
                                            disabled
                                            value={operandInput}
                                            InputProps={{
                                                endAdornment: (
                                                    <InputAdornment position='end'>
                                                        <Tooltip title={translations.campaignEditor!.boostContainsTooltip} placement='top'>
                                                            <Icons.HelpOutline tabIndex={0} titleAccess={translations.campaignEditor!.boostContainsTooltip} sx={{ fontSize: '18px', mx: '8px', cursor: 'help' }} />
                                                        </Tooltip>
                                                    </InputAdornment>
                                                )
                                            }}
                                        />
                                    ) : typeof boost.operand === 'number'
                                        ? (
                                            <TextField
                                                fullWidth
                                                size='small'
                                                variant='outlined'
                                                value={operandInput}
                                                onChange={(e) => {
                                                    const val = e.target.value;
                                                    // Allow only digits or empty string
                                                    if (/^\d*$/.test(val)) {
                                                        setOperandInput(val);
                                                    }
                                                }}
                                                onBlur={() => {
                                                    const numeric = operandInput === '' ? 0 : Number(operandInput);
                                                    setOperandInput(numeric.toString()); // reset input view
                                                    handleUpdateBoost('operandChange', numeric); // persist to store
                                                }}
                                            />
                                        ) : (fieldStats[boost.field]?.length > 0 || boost.operand?.length > 0) ? (
                                            <ChipContainer>
                                                <Autocomplete
                                                    multiple
                                                    limitTags={1}
                                                    size="small"
                                                    disableClearable
                                                    value={
                                                        boost.operand?.map((operandValue: string, index: number) => ({
                                                            label: operandValue,
                                                            id: index,
                                                        })) || []
                                                    }
                                                    // TODO: For autocomplete user label to display what to show it to the users and id for actual values to save to DB
                                                    options={
                                                        fieldStats[boost.field]?.map(({ value }, index) => ({
                                                            label: value,
                                                            id: index,
                                                        })) || []
                                                    }
                                                    isOptionEqualToValue={(option, value) => option.label === value.label}
                                                    onChange={(_event, newValue) => handleUpdateBoost('fieldsChange', newValue)}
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
                                                <ChipWrapper>
                                                    {
                                                        boost.operand?.map((operandValue: string, index: number) => (
                                                            <Chip
                                                                key={index}
                                                                label={operandValue}
                                                                onDelete={() => {
                                                                    const updated = boost.operand.filter((_: any, i: number) => i !== index);
                                                                    handleUpdateBoost('fieldsChange', updated.map((val: string) => ({ label: val, id: val })));
                                                                }}
                                                                deleteIcon={<Icons.Close />}
                                                                size="small"
                                                            />
                                                        ))
                                                    }
                                                </ChipWrapper>
                                            </ChipContainer>
                                        ) : (
                                            <NoDataContainer>
                                                <NoDataBox text={translations.campaignEditor!.boostGropingFieldSortNoOptionPlaceholder}></NoDataBox>
                                            </NoDataContainer>
                                        )
                                )
                            }

                        </SortingOptionsContainer>
                    </ContentBox>
                    {boost.field === '' &&
                        <NoRuleCreated>{translations.campaignEditor!.noRuleCreatedLabel}</NoRuleCreated>
                    }
                </Container>
            </Box>
        );
    };

export default SortableBoost;
