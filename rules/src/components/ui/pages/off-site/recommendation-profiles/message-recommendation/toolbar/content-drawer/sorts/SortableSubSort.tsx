import React, { useState } from 'react';
import { CSS } from '@dnd-kit/utilities';
import { useFormikContext } from 'formik';
import { useSortable } from '@dnd-kit/sortable';
import { BoostsType } from '@/enums/boosts-type';
import Icons from '@/components/ui/common/elements/Icons';
import { getFieldStatsAction } from '@/store/fields/action';
import Box from '@/components/ui/common/elements/layout/Box';
import { BoostRule } from '@/models/EmailRecommendationProfiles';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { useAppDispatch, useFields, useTranslation, useAppSelector, RootState } from '@/store';
import { getProductListAction, getRecommendedProductsAction } from '@/store/email-recommendation-products/action';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { BoostSortByOptionsDynamic } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/constants';
import { ActionsRow, Container, ContentBox, Count, Header, NoRuleCreated, OrderButton, SortingContainer, SortingOptionsContainer, SortingFieldContainer } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/boosts/styles/SortableSubSort.style';

const SortableSubSort: React.FC<
    {
        index: number;
        type: BoostsType;
        boost: BoostRule;
        subSortBoosts?: BoostRule[];
        boostingBoosts?: BoostRule[];
    }
> = (
    {
        type,
        index,
        boost,
        subSortBoosts,
        boostingBoosts
    }
) => {
        const { translations } = useTranslation();
        const { fieldMapByKeyName, fieldMapByKeyId, fieldStats, fields, beaconBoostFields } = useFields();
        const { customDynamicSearchValue } = useAppSelector((state: RootState) => state.emailRecommendationEditorState);
        const { setFieldValue, values, touched, setTouched } = useFormikContext<FormData>();
        const [orderChangeHover, setOrderChangeHover] = useState(false);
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

        const refreshPreview = (mergedBoosts: BoostRule[]) => {
            if (values.recType === 'custom') {
                appDispatch(getProductListAction(values.recType === 'custom', {
                    q: customDynamicSearchValue,
                    filter: values.filter || {},
                    boost: { rules: mergedBoosts }
                }));
            }
            else {
                appDispatch(getRecommendedProductsAction({ ...values, boost: { rules: mergedBoosts } }));
            }
        };

        const handleUpdateBoost = async (action: string, value?: any) => {
            const currentBoosts = type === BoostsType.BOOSTS ? (boostingBoosts || []) : (subSortBoosts || []);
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
                case 'orderChange':
                    newBoost.direction = newBoost.direction === 'asc' ? 'desc' : 'asc';
                    break;
                default:
                    return;
            }

            currentBoosts[index] = newBoost;
            const mergedBoosts = type === BoostsType.BOOSTS
                ? [...currentBoosts, ...subSortBoosts || []]
                : [...boostingBoosts || [], ...currentBoosts];
            await setFieldValue('boost.rules', mergedBoosts);
            refreshPreview(mergedBoosts);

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
                                        placeholder={translations.marketingAutomation!.boostSelectvaluesPlaceholder}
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
                                    value={boost.operator ?? ''}
                                    onChange={(event) => handleUpdateBoost('sortingChange', event.target.value)}
                                >
                                    {
                                        Object.entries(BoostSortByOptionsDynamic)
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
                            <SortingOptionsContainer direction={boost.direction ?? ''}>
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
                                            {translations.marketingAutomation![`boostsottoption-option-${boost.direction}`]}
                                        </OrderButton>
                                    )
                                }
                            </SortingOptionsContainer>
                        </ActionsRow>
                    </ContentBox>
                    {boost.field === '' &&
                        <NoRuleCreated>{translations.marketingAutomation!.noRuleCreatedLabel}</NoRuleCreated>
                    }
                </Container>
            </Box>
        );
    };

export default SortableSubSort;
