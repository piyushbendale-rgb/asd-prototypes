import sortBy from 'lodash/sortBy';
import { ValidationError } from 'yup';
import cloneDeep from 'lodash/cloneDeep';
import { getIn, useFormikContext } from 'formik';
import React, { useEffect, useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { getFieldStatsAction } from '@/store/fields/action';
import Box from '@/components/ui/common/elements/layout/Box';
import { BasicRule } from '@/models/PersonalizationSettings';
import { useAppDispatch, useFields, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { getMatchingProductsAction } from '@/store/personalization-settings-product-list/action';
import AutocompleteWithAdd from '@/components/ui/common/autocomplete-with-add/AutocompleteWithAdd';
import { doSort } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/helpers';
import MatchingProductsInfo from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/MatchingProductsInfo';
import { basicRuleSchema } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/rule-validation-schema';
import FormattedConditionLabel from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/FormattedConditionLabel';
import { numericFieldOpeators, stringFieldOperators } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/constants';
import { ButtonWrapper, Chip, ChipWrapper, ErrorButton, MultiFieldContainer, StyledFormControl } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/styles/AdvancedRule.style';

const AdvancedRule: React.FC<
    {
        path: string;
        parentPath: string;
        index: number;
        currentSelectedRuleName: string;
        editingRule: string;
        onEditingRuleChange: (_ruleId: string) => void;
        onShowEditorOpenErrorChange: (_show: boolean) => void;
    }
> = (
    {
        path,
        parentPath,
        index,
        currentSelectedRuleName,
        editingRule,
        onEditingRuleChange,
        onShowEditorOpenErrorChange
    }
) => {
        const { translations } = useTranslation();
        const { values, touched, setFieldValue } = useFormikContext();
        const { fields, fieldMapByKeyId, fieldMapByKeyName, fieldStats } = useFields();
        const setsPath = parentPath ? `${parentPath}.sets` : 'sets';
        const [editCondition, setEditCondition] = useState<boolean>(editingRule === `${setsPath}[${index}]`);
        const appDispatch = useAppDispatch();

        const ruleTypePath = path ? `${path}.ruleType` : 'ruleType';
        const fieldPath = path ? `${path}.field` : 'field';
        const operandPath = path ? `${path}.operand` : 'operand';
        const operatorPath = path ? `${path}.operator` : 'operator';
        const nameTouched = getIn(touched, 'name');

        const ruleType = getIn(values, ruleTypePath);
        const field = getIn(values, fieldPath);
        const operator = getIn(values, operatorPath);
        const operand = getIn(values, operandPath);

        // TODO: Revisit this file post EA to see if we can move code into smaller components
        const [conditionRuleState, setConditionRuleState] = useState<Omit<BasicRule, 'setType' | 'ruleType'>>({
            field,
            operator: operator || '=',
            operand
        });

        const [conditionRuleErrorState, setConditionRuleErrorState] = useState({
            field: '',
            operator: '',
            operand: ''
        });

        const [conditionRuleTouchedState, setConditionRuleTouchedState] = useState({
            field: false,
            operator: false,
            operand: false
        });

        const allowedFields = fields.filter((id) => {
            const f = fieldMapByKeyId[id];
            return f.searchable ||
                f.displayed ||
                f.faceted ||
                f.comparable ||
                f.sorted ||
                f.highlighted;
        });

        const fieldOperators = ['integer', 'float'].includes(fieldMapByKeyId[fieldMapByKeyName[conditionRuleState.field]]?.type ?? '')
            ? { operators: numericFieldOpeators, suffix: 'numericOperator' }
            : { operators: stringFieldOperators, suffix: 'stringOperator' };

        const options = sortBy(allowedFields.map((f) => ({
            label: `${fieldMapByKeyId[f].displayName} (${fieldMapByKeyId[f].name})`,
            id: fieldMapByKeyId[f].name ?? '',
        })), option => option.label.toLowerCase());

        const isGreaterOrLessOperator = ['>', '<'].includes(conditionRuleState.operator ?? '');

        useEffect(() => {
            if (field) {
                getFieldStats(field);
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, []);

        useEffect(() => {
            if (conditionRuleState.field) {
                validateFields();
            }
            appDispatch(getMatchingProductsAction({ ruleType: 'basic', ...conditionRuleState }));
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [conditionRuleState]);

        const getFieldStats = (fieldName: string) => {
            if (!fieldStats[fieldName]) {
                appDispatch(getFieldStatsAction(fieldName));
            }
        };

        const validateFields = () => {
            try {
                basicRuleSchema(translations).validateSync(conditionRuleState, { abortEarly: false });
                setConditionRuleErrorState({ field: '', operator: '', operand: '' });
                return true;
            } catch (error) {
                if (error instanceof ValidationError) {
                    const errorObj = {
                        field: '',
                        operator: '',
                        operand: ''
                    };
                    error.inner?.forEach((e) => {
                        if (e.path) {
                            errorObj[e.path as keyof typeof errorObj] = e.message;
                        }
                    });
                    setConditionRuleErrorState(errorObj);
                }
                return false;
            }
        };

        const handleSaveCondition = async () => {
            setConditionRuleTouchedState({ field: true, operator: true, operand: true });
            if (!validateFields()) {
                return;
            }
            const currentSets = getIn(values, `${parentPath}`);
            const newSet = cloneDeep(currentSets);
            newSet.sets[index] = {
                ruleType: 'basic',
                field: conditionRuleState.field,
                operator: conditionRuleState.operator,
                operand: conditionRuleState.operand
            };
            if (parentPath) {
                setFieldValue(`${parentPath}`, newSet);
            } else {
                setFieldValue('sets', newSet.sets);
            }
            setEditCondition(false);
            onEditingRuleChange('');
            onShowEditorOpenErrorChange(false);
            setRuleName();
        };

        const setRuleName = () => {
            if (!nameTouched && !currentSelectedRuleName) {
                const name = conditionRuleState.field
                    ? (
                        fieldMapByKeyId[fieldMapByKeyName[conditionRuleState.field]].displayName
                        + (conditionRuleState.operator || '')
                        + (conditionRuleState.operand || []).join(',')
                    ).slice(0, 49)
                    : '';
                setFieldValue('name', name);
            }
        };

        const handleRemoveCondition = () => {
            const currentSets = getIn(values, `${parentPath}`);
            const newSet = cloneDeep(currentSets);
            newSet.sets.splice(index, 1);
            if (parentPath) {
                setFieldValue(`${parentPath}`, newSet);
            } else {
                setFieldValue('sets', newSet.sets);
            }
        };

        const handleRemoveOperand = (operand: string | number) => {
            setConditionRuleState(f => ({
                ...f,
                operand: f.operand.filter((o: string | number) => o !== operand) as string[] | number[]
            }));
        };

        const handleShowConditionEditor = () => {
            if (editingRule) return;
            setEditCondition(true);
            onEditingRuleChange(`${setsPath}[${index}]`);
        };
        const handleCloseCondition = () => {
            if (!ruleType) {
                handleRemoveCondition();
            }
            setEditCondition(false);
            onEditingRuleChange('');
            onShowEditorOpenErrorChange(false);
        };

        if (!editCondition) {
            return (
                <Box onClick={handleShowConditionEditor} sx={{ marginBlock: '8px', overflowWrap: 'anywhere', cursor: editingRule ? 'not-allowed' : 'pointer' }} role='button'>
                    <FormattedConditionLabel editingRule={!!editingRule} rule={{ field, operator, operand }} handleRemoveCondition={handleRemoveCondition} />
                </Box>
            );
        }

        const operandOptions = fieldStats[conditionRuleState.field]
            ? [...fieldStats[conditionRuleState.field]].sort((a, b) => doSort(a.value, b.value))
            : [];

        return (
            <Box>
                <Box>
                    <MultiFieldContainer>
                        <StyledFormControl width='40%'>
                            <label htmlFor={fieldPath}>
                                {translations.personalizationSettings!.globalRulesBasicRuleFieldLabel}
                            </label>
                            <Autocomplete
                                options={options}
                                isOptionEqualToValue={(option, value: unknown) => option.id === (value as string)}
                                value={conditionRuleState.field || null}
                                onChange={async (_, value) => {
                                    const fieldValue = value as { label: string; id: string };
                                    if (value) getFieldStats(fieldValue.id);
                                    setConditionRuleState(s => ({
                                        ...s,
                                        field: fieldValue?.id ?? '',
                                        operator: '=',
                                        operand: []
                                    }));
                                    setConditionRuleTouchedState(s => ({
                                        ...s,
                                        field: true
                                    }));
                                }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        fullWidth
                                        size='small'
                                        name={fieldPath}
                                        variant='outlined'
                                        value={conditionRuleState.field}
                                        error={!!conditionRuleErrorState?.field && conditionRuleTouchedState.field}
                                        placeholder={translations.personalizationSettings!.globalRulesBasicRuleFieldPlaceholder}
                                        helperText={conditionRuleTouchedState.field ? conditionRuleErrorState.field : ''}
                                    />
                                )}
                            />
                        </StyledFormControl>
                        <StyledFormControl width='20%'>
                            <label htmlFor={operatorPath}>
                                {translations.personalizationSettings!.globalRulesBasicRuleConditionLabel}
                            </label>
                            <StandardSelect
                                displayEmpty
                                size='small'
                                name={operatorPath}
                                fullWidth
                                className='display_empty'
                                variant='outlined'
                                renderValue={(selected: any) => {
                                    return selected;
                                }}
                                value={translations.personalizationSettings![`${conditionRuleState.operator}-${fieldOperators.suffix}`] || ''}
                                error={!!(conditionRuleState.field && !!(conditionRuleErrorState?.operator && conditionRuleTouchedState.operator))}
                                onChange={(event: any) => {
                                    setConditionRuleState(s => ({
                                        ...s,
                                        operator: event.target.value,
                                        operand: (['>', '<'].includes(event.target.value)
                                            ? (conditionRuleState.operand?.[0] !== undefined
                                                ? [conditionRuleState.operand[0]]
                                                : [])
                                            : conditionRuleState.operand) as string[]
                                    }));
                                    setConditionRuleTouchedState(s => ({
                                        ...s,
                                        operator: true
                                    }));
                                }}
                                helperText={conditionRuleTouchedState.operator ? conditionRuleErrorState?.operator : ''}
                                title={translations.personalizationSettings![`${conditionRuleState.operator}-${fieldOperators.suffix}`]}
                            >
                                {fieldOperators.operators.map(
                                    (operator) => (
                                        <MenuItem
                                            key={operator}
                                            value={operator}
                                        >
                                            {translations.personalizationSettings![`${operator}-${fieldOperators.suffix}`]}
                                        </MenuItem>
                                    ),
                                )}
                            </StandardSelect>
                        </StyledFormControl>
                        {conditionRuleState.field &&
                            <StyledFormControl width='40%'>
                                <label htmlFor={operandPath}>
                                    {translations.personalizationSettings!.globalRulesBasicRuleFieldValuesLabel}
                                </label>
                                <>
                                    {
                                        fieldStats
                                        && fieldStats[conditionRuleState.field]
                                        && (
                                            <>
                                                <AutocompleteWithAdd
                                                    isMultiple={!isGreaterOrLessOperator}
                                                    limitTags={1}
                                                    currentValue={conditionRuleState.operand}
                                                    options={
                                                        operandOptions.map(({ value }) => ({
                                                            label: value,
                                                            id: value,
                                                        })) || []
                                                    }
                                                    handleChange={(_event, newValue) => {
                                                        const isNumberField = ['integer', 'float'].includes(fieldMapByKeyId[fieldMapByKeyName[conditionRuleState.field]]?.type);
                                                        let values: string[] | number[] = [];
                                                        if (isGreaterOrLessOperator) {
                                                            const val = newValue as { label: string; id: string | number; };
                                                            values = (isNumberField
                                                                ? [+val.id]
                                                                : [val.id]) as string[] | number[];
                                                        } else {
                                                            values = newValue ? (newValue as { label: string; id: number }[]).map(val => isNumberField ? +val.id : val.id) : [];
                                                        }
                                                        setConditionRuleState(s => ({
                                                            ...s,
                                                            operand: values,
                                                        }));
                                                        setConditionRuleTouchedState(s => ({
                                                            ...s,
                                                            operand: true
                                                        }));
                                                    }}
                                                    handleKeyDownSuccess={async (value: string[] | number[]) => {
                                                        setConditionRuleState(s => ({
                                                            ...s,
                                                            operand: value
                                                        }));
                                                    }}
                                                    placeholder={translations.personalizationSettings!.formFiltersTabFilterValuePlaceholder}
                                                    error={!!conditionRuleErrorState?.operand && conditionRuleTouchedState.operand}
                                                    helperText={conditionRuleTouchedState.operand ? conditionRuleErrorState.operand : ''}
                                                    renderTags={() => null}
                                                    addNewValueText={translations.personalizationSettings!.addNewValueText}
                                                />
                                                {!isGreaterOrLessOperator &&
                                                    <ChipWrapper sx={{ mt: '12px' }}>
                                                        {conditionRuleState.operand.map((operand: number | string) => (
                                                            <Chip
                                                                key={operand}
                                                                label={operand}
                                                                title={operand.toString()}
                                                                onDelete={() => handleRemoveOperand(operand)}
                                                                deleteIcon={<Icons.Close />}
                                                                size='small'
                                                            />
                                                        ))}
                                                    </ChipWrapper>
                                                }
                                            </>
                                        )
                                    }
                                </>
                            </StyledFormControl>
                        }
                        {
                            <ButtonWrapper>
                                <Button
                                    variant='contained'
                                    size='small'
                                    onClick={handleSaveCondition}
                                    sx={{ py: '18px' }}
                                >
                                    {translations.personalizationSettings!.globalRulesAdvancedRuleAddButtonLabel}
                                </Button>

                                <ErrorButton
                                    variant='outlined'
                                    color="error"
                                    size='small'
                                    onClick={handleCloseCondition}
                                >
                                    <Icons.Close />
                                </ErrorButton>
                            </ButtonWrapper>
                        }
                    </MultiFieldContainer>
                </Box >
                <MatchingProductsInfo />
            </Box >
        );
    };

export default AdvancedRule;
