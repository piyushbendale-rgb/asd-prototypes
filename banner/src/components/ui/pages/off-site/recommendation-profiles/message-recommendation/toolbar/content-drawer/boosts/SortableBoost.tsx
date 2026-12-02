import React, { useState } from 'react';
import { CSS } from '@dnd-kit/utilities';
import { useFormikContext } from 'formik';
import { useSortable } from '@dnd-kit/sortable';
import { BoostsType } from '@/enums/boosts-type';
import Icons from '@/components/ui/common/elements/Icons';
import { getFieldStatsAction } from '@/store/fields/action';
import Box from '@/components/ui/common/elements/layout/Box';
import { BoostRule } from '@/models/EmailRecommendationProfiles';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import { useAppDispatch, useFields, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { getRecommendedProductsAction } from '@/store/email-recommendation-products/action';
import { BoostSortByOptions } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/constants';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { Chip, ChipContainer, ChipWrapper, Container, ContentBox, Count, Header, NoDataContainer, SortingContainer, SortingOptionsContainer, NoRuleCreated } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/boosts/styles/SortableBoosts.style';

const SortableBoost: React.FC<
    {
        boost: BoostRule;
        index: number;
        type: BoostsType;
        subSortBoosts?: BoostRule[];
        boostingBoosts?: BoostRule[];
    }
> = (
    {
        boost,
        index,
        type,
        subSortBoosts,
        boostingBoosts
    }
) => {
        const [operandInput, setOperandInput] = useState(boost.operand?.toString() ?? '0');
        const { fieldMapByKeyName, fieldMapByKeyId, fieldStats, fields, beaconBoostFields } = useFields();
        const { translations } = useTranslation();
        const { setFieldValue, values, touched, setTouched } = useFormikContext<FormData>();
        const appDispatch = useAppDispatch();

        const updateBoostRulesTouched = async (nextRulesTouched: any[]) => {
            await setTouched({
                ...touched,
                boost: {
                    ...touched.boost,
                    rules: nextRulesTouched,
                },
            }, false);
        };

        const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
            id: `${index}`,
            transition: {
                duration: 500,
                easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
            },
            animateLayoutChanges: () => false,
        });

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

        const refreshPreview = (mergedBoosts: BoostRule[]) => {
            appDispatch(getRecommendedProductsAction({ ...values, boost: { rules: mergedBoosts } }));
        };

        const handleUpdateBoost = async (action: string, value?: any) => {
            const currentBoosts = boostingBoosts || [];
            let newBoost = { ...currentBoosts[index] };

            switch (action) {
                case 'sortingChange':
                    newBoost = {
                        ...newBoost,
                        operator: value ?? '',
                        operand: value === '<' || value === '>' ? [0] : [],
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
                case 'fieldsChange':
                    const updatedOperands = value.map(
                        (operand: { label: string; id: string | number }) => {
                            if (typeof operand.label === 'number') return operand.label;
                            const parsed = Number(operand.label);
                            return Number.isNaN(parsed) ? operand.label : parsed;
                        }
                    );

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
                    const removedRuleIndex = (values.boost?.rules || []).findIndex((rule) => rule === currentBoosts[index]);
                    const currentBoostsAfterRemove = currentBoosts.filter((_, i) => i !== index);
                    const mergedBoosts = type === BoostsType.BOOSTS
                        ? [...currentBoostsAfterRemove, ...subSortBoosts || []]
                        : [...boostingBoosts || [], ...currentBoostsAfterRemove];
                    await setFieldValue('boost.rules', mergedBoosts);
                    if (removedRuleIndex >= 0) {
                        const currentTouchedRules = Array.isArray(touched.boost?.rules) ? touched.boost.rules : [];
                        const nextTouchedRules = currentTouchedRules.filter((_, i) => i !== removedRuleIndex);
                        await updateBoostRulesTouched(nextTouchedRules);
                    }
                    refreshPreview(mergedBoosts);
                    return;
                default:
                    return;
            }

            currentBoosts[index] = newBoost;
            const mergedBoosts = type === BoostsType.BOOSTS
                ? [...currentBoosts, ...subSortBoosts || []]
                : [...boostingBoosts || [], ...currentBoosts];
            await setFieldValue('boost.rules', mergedBoosts);
            if (newBoost.operand && newBoost.operand.length > 0) {
                refreshPreview(mergedBoosts);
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
                            <Typography>{translations.marketingAutomation!.boostRuleConfigurationsLabel}</Typography>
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
                                        placeholder={translations.marketingAutomation!.boostSelectvaluesPlaceholder}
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

                                            return true;
                                        })
                                        .map(([operator, option]) => (
                                            <MenuItem key={operator} value={operator}>
                                                {translations.marketingAutomation![`boostsottoption-option-${option}`]}
                                            </MenuItem>
                                        ))
                                }
                            </StandardSelect>
                        </SortingContainer>

                        <SortingOptionsContainer>
                            {
                                type === BoostsType.BOOSTS
                                && (typeof boost.operand === 'number'
                                    ? (
                                        <TextField
                                            fullWidth
                                            size='small'
                                            variant='outlined'
                                            value={operandInput}
                                            onChange={(e) => {
                                                const val = e.target.value;
                                                if (/^\d*$/.test(val)) {
                                                    setOperandInput(val);
                                                }
                                            }}
                                            onBlur={() => {
                                                const numeric = operandInput === '' ? 0 : Number(operandInput);
                                                setOperandInput(numeric.toString());
                                                handleUpdateBoost('operandChange', numeric);
                                            }}
                                        />
                                    ) : fieldStats[boost.field]?.length > 0 ? (
                                        <ChipContainer>
                                            <Autocomplete
                                                multiple
                                                limitTags={1}
                                                size="small"
                                                disableClearable
                                                value={
                                                    (boost.operand || []).map((operandValue: string | number, index: number) => ({
                                                        label: String(operandValue),
                                                        id: String(index),
                                                    }))
                                                }
                                                options={
                                                    fieldStats[boost.field]?.map(({ value }, index) => ({
                                                        label: value,
                                                        id: String(index),
                                                    })) || []
                                                }
                                                isOptionEqualToValue={(option, value) => option.label === value.label}
                                                onChange={(_event, newValue) => handleUpdateBoost('fieldsChange', newValue)}
                                                renderTags={() => null}
                                                renderInput={(params) => (
                                                    <TextField
                                                        {...params}
                                                        placeholder={translations.marketingAutomation!.boostSelectvaluesPlaceholder}
                                                        variant="outlined"
                                                        fullWidth
                                                    />
                                                )}
                                            />
                                            <ChipWrapper>
                                                {
                                                    boost.operand?.map((operandValue: string | number, index: number) => (
                                                        <Chip
                                                            key={index}
                                                            label={String(operandValue)}
                                                            onDelete={() => {
                                                                const updated = boost.operand!.filter((_: any, i: number) => i !== index);
                                                                handleUpdateBoost('fieldsChange', updated.map((val: string | number) => ({ label: String(val), id: val })));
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
                                            <NoDataBox text={translations.marketingAutomation!.boostGropingFieldSortNoOptionPlaceholder}></NoDataBox>
                                        </NoDataContainer>
                                    )
                                )
                            }

                        </SortingOptionsContainer>
                    </ContentBox>
                    {boost.field === '' &&
                        <NoRuleCreated>{translations.marketingAutomation!.noRuleCreatedLabel}</NoRuleCreated>
                    }
                </Container>
            </Box>
        );
    };

export default SortableBoost;
