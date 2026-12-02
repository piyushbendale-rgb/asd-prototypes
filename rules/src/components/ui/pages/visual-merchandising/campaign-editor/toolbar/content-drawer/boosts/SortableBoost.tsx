import theme from '@/components/theme';
import React, { useState } from 'react';
import { CSS } from '@dnd-kit/utilities';
import { Campaign } from '@/models/Campaign';
import { useSortable } from '@dnd-kit/sortable';
import { BoostsType } from '@/enums/boosts-type';
import Icons from '@/components/ui/common/elements/Icons';
import { getFieldStatsAction } from '@/store/fields/action';
import Box from '@/components/ui/common/elements/layout/Box';
import NoData from '@/components/ui/common/no-data-box/Index';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import { InputAdornment, MenuItem, TextField } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import { BoostSortByOptions } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/constants';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction, setTabValidationStateAction } from '@/store/campaign-editor/action';
import { Count, DragTitle, SortingContainer, SortingOptionsContainer, NoDataContainer, ChipContainer, ChipWrapper, Chip } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/styles/SortedItem.style';

const SortableBoost: React.FC<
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
        const { experimentLiveState, parentCampaignEditorState } = useAppSelector((state: RootState) => state.campaignEditorState);
        const { firstGlobalCampaign } = useAppSelector((state: RootState) => state.campaignsState);
        const campaignsMap = useSyncExternalWindowStore('campaignsMap');
        const { fieldMapByKeyName, fieldMapByKeyId, fieldStats, beaconBoostFields } = useFields();
        const { translations } = useTranslation();
        const appDispatch = useAppDispatch();
        const [operandInput, setOperandInput] = useState(boost.operand?.toString() ?? '0');

        const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
            id: `${index}`,
            transition: {
                duration: 500,
                easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
            },
            animateLayoutChanges: () => false,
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
                case 'fieldsChange':
                    const updatedOperands = value.map((operand: { label: string; id: number }) => operand.label);
                    newBoost = {
                        ...newBoost,
                        operand: [...updatedOperands]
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
                    if (experimentLiveState !== 'EMPTY') {
                        await appDispatch(setChildCampaignEditorFormAction('BOOSTS', { boosts: mergedBoosts }, true));
                    } else {
                        await appDispatch(setParentCampaignEditorFormStateAction('BOOSTS', { boosts: mergedBoosts }, true));
                    }

                    const hasInvalidBoosts = mergedBoosts.some(
                        boost => ['=', '!=', 'contains'].includes(boost.operator) && !boost.operand.length
                    );
                    const hasTooManyContains = mergedBoosts.filter(boost => boost.operator === 'contains').length > 2;

                    if (!hasInvalidBoosts && !hasTooManyContains) {
                        if (
                            parentCampaignEditorState?.triggerType !== CampaignTriggerType.GLOBAL
                            && (campaignsMap?.[firstGlobalCampaign ?? 0]?.boosts?.length ?? 0) > 0
                        ) {
                            appDispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.BOOSTS, mergedBoosts.length === 0));
                        } else {
                            appDispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.BOOSTS, false));
                        }
                    }

                    return;
                default:
                    return;
            }

            const previousBoost = currentBoosts[index];
            // Assign the new boost to the current index in the boosts array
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

            const hasInvalidBoosts = mergedBoosts.some(
                boost => ['=', '!=', 'contains'].includes(boost.operator) && !boost.operand.length
            );
            const hasTooManyContains = mergedBoosts.filter(boost => boost.operator === 'contains').length > 2;

            if (!hasInvalidBoosts && !hasTooManyContains) {
                appDispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.BOOSTS, false));
            } else if (
                hasTooManyContains
                || (
                    action !== 'sortingChange'
                    && previousBoost.operand.length > 0
                    && newBoost.operand.length === 0
                )
            ) {
                // Show the invalid boosts notes right away instead of waiting for save
                appDispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.BOOSTS, true));
            }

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
                <DragTitle>
                    {type === BoostsType.BOOSTS && <Count isBeaconBoostRule={beaconBoostFields.includes(fieldMapByKeyName?.[boost.field])}>{index + 1}</Count>}
                    <Typography>{fieldMapByKeyId[fieldMapByKeyName?.[boost.field]]?.displayName || boost.field}</Typography>
                </DragTitle>
                <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                    <Icons.DragIndicator {...listeners} sx={{ mt: '8px', cursor: 'grab' }} />
                    <SortingContainer type={type}>
                        <StandardSelect
                            size='small'
                            displayEmpty
                            value={boost.operator}
                            onChange={(event) => handleUpdateBoost('sortingChange', event.target.value)}
                        >
                            {Object.entries(BoostSortByOptions)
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

                    <SortingOptionsContainer direction={boost.direction}>
                        <Icons.ArrowRight sx={{ mt: '8px' }} />
                        {
                            type === BoostsType.BOOSTS
                            && (
                                boost.operator === 'contains'
                                    ? (
                                        <TextField
                                            fullWidth
                                            size='small'
                                            variant='outlined'
                                            value={operandInput}
                                            onChange={(e) => setOperandInput(e.target.value)}
                                            onBlur={() => {
                                                setOperandInput(operandInput.trim());
                                                handleUpdateBoost('operandChange', operandInput.trim());
                                            }}
                                            inputProps={{
                                                maxLength: 255
                                            }}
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
                                    )
                                    : typeof boost.operand === 'number'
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
                                        ) : fieldStats[boost.field]?.length > 0 || boost.operand?.length > 0 ? (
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
                                                                isBeaconBoostRule={beaconBoostFields.includes(fieldMapByKeyName?.[boost.field])}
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
                                                <NoData text={translations.campaignEditor!.boostGropingFieldSortNoOptionPlaceholder}></NoData>
                                            </NoDataContainer>
                                        )
                            )
                        }
                        <IconButton
                            icon='RemoveCircleOutline'
                            sx={{ svg: { fill: theme.palette.red.dark2 } }}
                            onClick={() => handleUpdateBoost('removeBoost')} />
                    </SortingOptionsContainer>
                </Box>
            </Box>
        );
    };

export default SortableBoost;
