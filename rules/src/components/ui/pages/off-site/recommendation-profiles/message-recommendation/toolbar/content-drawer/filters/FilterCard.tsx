import React, { useMemo, useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { getFieldStatsAction } from '@/store/fields/action';
import Box from '@/components/ui/common/elements/layout/Box';
import NoData from '@/components/ui/common/no-data-box/Index';
import { FilterRule } from '@/models/EmailRecommendationProfiles';
import { ErrorMessage, FormikErrors, useFormikContext } from 'formik';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import AutocompleteWithAdd from '@/components/ui/common/autocomplete-with-add/AutocompleteWithAdd';
import { getProductListAction, getRecommendedProductsAction } from '@/store/email-recommendation-products/action';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { numericFieldOpeators, stringFieldOperators } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/constants';
import { Container, Header, ContentBox, FilterFieldRow, OperandContainer, Chip, ChipWrapper, Skeleton, NoDataContainer } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/filters/styles/FilterCard.style';

const FilterCard: React.FC<
    {
        index: number
    }
> = (
    {
        index
    }
) => {
        const { translations } = useTranslation();
        const { values, setFieldValue, errors, touched, setTouched } = useFormikContext<FormData>();
        const { recTypes } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);
        const { customDynamicSearchValue } = useAppSelector((state: RootState) => state.emailRecommendationEditorState);
        const { fields, fieldMapByKeyId, fieldMapByKeyName, fieldStats } = useFields();
        const appDispatch = useAppDispatch();
        const rule = values.filter.rules[index];
        const [operandInput, setOperandInput] = useState(rule.operand?.toString() ?? '');

        const updateRulesTouched = async (nextRulesTouched: any[]) => {
            await setTouched({
                ...touched,
                filter: {
                    ...touched.filter,
                    rules: nextRulesTouched,
                },
            }, false);
        };

        const allowedFields = useMemo(() => {
            const allFields = fields.filter((id) => {
                const f = fieldMapByKeyId[id];
                if (values.recType === recTypes.CUSTOM) {
                    return f.searchable || f.displayed || f.faceted || f.comparable || f.sorted || f.highlighted;
                }
                return f.recsFilter;
            }).map((field) => ({
                label: `${fieldMapByKeyId[field].displayName} (${fieldMapByKeyId[field].name})`,
                id: fieldMapByKeyId[field].name ?? '',
            }));
            return allFields.sort((a, b) => a.label.toLowerCase().localeCompare(b.label.toLowerCase()));
        }, [fields, values.recType, recTypes, fieldMapByKeyId]);

        const isNumericField = ['integer', 'float'].includes(
            fieldMapByKeyId[fieldMapByKeyName[rule.field]]?.type ?? ''
        );
        const fieldOperators = isNumericField ? numericFieldOpeators : stringFieldOperators;
        const isGreaterOrLess = ['>', '<'].includes(rule.operator ?? '');
        const isEqualOrNotEqual = ['=', '!='].includes(rule.operator ?? '');

        const getFieldStats = (fieldName: string) => {
            if (!fieldStats[fieldName]) {
                appDispatch(getFieldStatsAction(fieldName));
            }
        };

        const refreshPreview = (updatedRules: typeof values.filter.rules) => {
            if (values.recType === 'custom') {
                appDispatch(getProductListAction(values.recType === 'custom', {
                    q: customDynamicSearchValue,
                    filter: { ...values.filter, rules: updatedRules },
                    boost: values.boost || {}
                }));
            }
            else {
                appDispatch(getRecommendedProductsAction({ ...values, filter: { ...values.filter, rules: updatedRules } }));
            }
        };

        const handleUpdateFilter = async (action: string, value?: any) => {
            let newRule = { ...rule };
            switch (action) {
                case 'fieldChange':
                    if (value?.id) getFieldStats(value.id);
                    const isNewFieldNumeric = ['integer', 'float'].includes(
                        fieldMapByKeyId[fieldMapByKeyName[value?.id]]?.type ?? ''
                    );
                    const defaultOperator = (isNewFieldNumeric ? numericFieldOpeators : stringFieldOperators)[0];
                    newRule = { ...rule, field: value?.id ?? '', operator: defaultOperator, operand: [] };
                    break;
                case 'operatorChange':
                    if (value === 'between') {
                        const updatedRules = [...values.filter.rules];
                        updatedRules[index] = { ...rule, operator: '>', operand: [] };
                        updatedRules.splice(index + 1, 0, { ...rule, operator: '<', operand: [] });
                        await setFieldValue('filter.rules', updatedRules);
                        const currentTouchedRules = Array.isArray(touched.filter?.rules) ? [...touched.filter.rules] : [];
                        currentTouchedRules.splice(index + 1, 0, {});
                        await updateRulesTouched(currentTouchedRules);
                        return;
                    }
                    newRule = { ...rule, operator: value, operand: [] };
                    break;
                case 'operandChange':
                    const numeric = value === '' ? 0 : Number(value);
                    setOperandInput(numeric.toString());
                    newRule = { ...rule, operand: [numeric] };
                    break;
                case 'operandSelectChange':
                    newRule = { ...rule, operand: value as typeof rule.operand };
                    break;
                case 'operandRemove':
                    newRule = { ...rule, operand: value };
                    break;
                case 'removeFilter':
                    const updatedRules = values.filter.rules.filter((_, i) => i !== index);
                    await setFieldValue('filter.rules', updatedRules);
                    const currentTouchedRules = Array.isArray(touched.filter?.rules) ? touched.filter.rules : [];
                    const nextTouchedRules = currentTouchedRules.filter((_, i) => i !== index);
                    await updateRulesTouched(nextTouchedRules);
                    refreshPreview(updatedRules);
                    return;
                default:
                    return;
            }
            const mergedRules = values.filter.rules.map((r, i) => i === index ? newRule : r);
            await setFieldValue('filter.rules', mergedRules);
            if (
                newRule.operand?.length > 0 &&
                mergedRules.every(r => r.operand?.length > 0)
            ) {
                refreshPreview(mergedRules);
            }
        };

        return (
            <Container>
                <Header>
                    <Box>
                        <Typography>Filter {index + 1}</Typography>
                    </Box>
                    <Icons.DoDisturbOnOutlined onClick={() => handleUpdateFilter('removeFilter')} />
                </Header>
                <ContentBox>
                    <FilterFieldRow>
                        <Autocomplete
                            size="small"
                            disableClearable
                            value={rule.field ? { label: rule.field, id: rule.field } : null}
                            options={allowedFields}
                            isOptionEqualToValue={(option, value) => option.id === value.id}
                            getOptionLabel={(option: any) => option.label ?? ''}
                            onChange={(_event, newValue) => handleUpdateFilter('fieldChange', newValue)}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    placeholder={translations.marketingAutomation!.formFiltersTabFilterValuePlaceholder}
                                    variant="outlined"
                                    fullWidth
                                />
                            )}
                        />
                        <StandardSelect
                            size='small'
                            displayEmpty
                            disabled={!rule.field}
                            value={rule.operator ?? ''}
                            onChange={(event: any) => handleUpdateFilter('operatorChange', event.target.value)}
                            renderValue={(selected: any) => selected
                                ? (translations.marketingAutomation![`${selected}-${isNumericField ? 'numericOperator' : 'stringOperator'}`] as string) || selected
                                : ''}
                        >
                            {fieldOperators.map((operator) => (
                                <MenuItem key={operator} value={operator}>
                                    {translations.marketingAutomation![`${operator}-${isNumericField ? 'numericOperator' : 'stringOperator'}`]}
                                </MenuItem>
                            ))}
                        </StandardSelect>
                    </FilterFieldRow>
                    {rule.field && rule.operator && (
                        <OperandContainer>
                            {isGreaterOrLess ? (
                                <Box sx={{ display: 'flex', gap: '8px', width: '100%' }}>
                                    <TextField
                                        fullWidth
                                        size='small'
                                        variant='outlined'
                                        value={operandInput}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            if (/^\d*\.?\d*$/.test(val)) setOperandInput(val);
                                        }}
                                        onBlur={() => handleUpdateFilter('operandChange', operandInput)}
                                        error={(touched.filter?.rules?.[index]?.field
                                            && !!(errors.filter?.rules?.[index] as FormikErrors<FilterRule>)?.operand)}
                                        helperText={<ErrorMessage name={`filter.rules[${index}].operand`} />}
                                    />
                                </Box>
                            ) : isEqualOrNotEqual ? (
                                !fieldStats[rule.field] ? (
                                    <Skeleton />
                                ) : fieldStats[rule.field]?.length === 0 ? (
                                    <NoDataContainer>
                                        <NoData text={translations.marketingAutomation!.boostGropingFieldSortNoOptionPlaceholder} />
                                    </NoDataContainer>
                                ) : (
                                    <Box sx={{ width: '100%' }}>
                                        <AutocompleteWithAdd
                                            isMultiple
                                            limitTags={1}
                                            isNumericField={isNumericField}
                                            currentValue={rule.operand}
                                            options={
                                                (fieldStats[rule.field]?.map(({ value }) => ({
                                                    label: value,
                                                    id: value,
                                                })) || []).sort((a, b) => {
                                                    const numA = isNaN(Number(a.label)) ? a.label : Number(a.label);
                                                    const numB = isNaN(Number(b.label)) ? b.label : Number(b.label);
                                                    if (typeof numA === 'number' && typeof numB === 'number') return numA - numB;
                                                    return String(numA).toLowerCase().localeCompare(String(numB).toLowerCase());
                                                })
                                            }
                                            handleChange={(_event, newValue) => {
                                                const value = (newValue as { label: string; id: string | number }[]).map(
                                                    v => isNumericField ? Number(v.id) : v.id
                                                );
                                                if (newValue) handleUpdateFilter('operandSelectChange', value);
                                            }}
                                            placeholder={translations.marketingAutomation!.formFiltersTabFilterValuePlaceholder}
                                            renderTags={() => null}
                                            addNewValueText={translations.marketingAutomation!.addNewValueText}
                                        />
                                        <ChipWrapper>
                                            {rule.operand.map((operand) => (
                                                <Chip
                                                    key={String(operand)}
                                                    label={String(operand)}
                                                    title={String(operand)}
                                                    onDelete={() => {
                                                        const updated = rule.operand.filter((o) => o !== operand) as typeof rule.operand;
                                                        handleUpdateFilter('operandRemove', updated);
                                                    }}
                                                    deleteIcon={<Icons.Close />}
                                                    size='small'
                                                />
                                            ))}
                                        </ChipWrapper>
                                    </Box>
                                )
                            ) : null}
                        </OperandContainer>
                    )}
                    {(!rule.field || !rule.operator) && (
                        <NoDataContainer>
                            <NoData text={translations.marketingAutomation!.boostGropingFieldSortNoOptionPlaceholder} />
                        </NoDataContainer>
                    )}
                </ContentBox>
            </Container>
        );
    };

export default FilterCard;
