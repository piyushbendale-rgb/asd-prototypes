import sortBy from 'lodash/sortBy';
import React, { useEffect } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { getFieldStatsAction } from '@/store/fields/action';
import Box from '@/components/ui/common/elements/layout/Box';
import { ErrorMessage, getIn, useFormikContext } from 'formik';
import { useAppDispatch, useFields, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import EllipsisTooltip from '@/components/ui/common/ellipsis-tooltip/Index';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { doSort } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/helpers';
import { numericFieldOpeators, stringFieldOperators } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/constants';
import { ChipContainer, Chip, MultiFieldContainer, StyledFormControl, AutocompleteWithAdd } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/styles/BasicRule.style';

const BasicRule: React.FC<
    {
        path: string;
        currentSelectedRuleName: string;
    }
> = (
    {
        path,
        currentSelectedRuleName
    }
) => {
        const { translations } = useTranslation();
        const { values, errors, setFieldValue, touched } = useFormikContext();
        const { fields, fieldMapByKeyId, fieldMapByKeyName, fieldStats } = useFields();
        const appDispatch = useAppDispatch();
        const allowedFields = fields.filter((id) => {
            const f = fieldMapByKeyId[id];
            return f.searchable ||
                f.displayed ||
                f.faceted ||
                f.comparable ||
                f.sorted ||
                f.highlighted;
        });


        const options = sortBy(allowedFields.map((f) => ({
            label: `${fieldMapByKeyId[f].displayName} (${fieldMapByKeyId[f].name})`,
            id: fieldMapByKeyId[f].name ?? '',
        })), option => option.label.toLowerCase());

        const fieldPath = path ? `${path}.field` : 'field';
        const operandPath = path ? `${path}.operand` : 'operand';
        const operatorPath = path ? `${path}.operator` : 'operator';

        const field = getIn(values, fieldPath);
        const operator = getIn(values, operatorPath);
        const operand = getIn(values, operandPath);

        const nameTouched = getIn(touched, 'name');
        const fieldTouched = getIn(touched, fieldPath);
        const operatorTouched = getIn(touched, operatorPath);
        const operandTouched = getIn(touched, operandPath);

        const fieldError = getIn(errors, fieldPath);
        const operatorError = getIn(errors, operatorPath);
        const operandError = getIn(errors, operandPath);
        const isGreaterOrLessOperator = ['>', '<'].includes(operator ?? '');

        const fieldOperators = ['integer', 'float'].includes(fieldMapByKeyId[fieldMapByKeyName[field]]?.type ?? '')
            ? { operators: numericFieldOpeators, suffix: 'numericOperator' }
            : { operators: stringFieldOperators, suffix: 'stringOperator' };

        useEffect(() => {
            if (field) {
                getFieldStats(field);
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, []);

        const getFieldStats = (fieldName: string) => {
            // TODO: Move this check to getFieldStatsAction so that  we dont need to check everywhere
            if (!fieldStats[fieldName]) {
                appDispatch(getFieldStatsAction(fieldName));
            }
        };

        const setRuleName = (field: string, operator: string, operand: (string | number)[]) => {
            if (!nameTouched && !currentSelectedRuleName) {
                const name = field
                    ? (
                        fieldMapByKeyId[fieldMapByKeyName[field]].displayName
                        + (operator || '')
                        + (operand || []).join(',')
                    ).slice(0, 49)
                    : '';
                setFieldValue('name', name);
            }
        };

        const operandOptions = fieldStats[field]
            ? [...fieldStats[field]].sort((a, b) => doSort(a.value, b.value))
            : [];

        return (
            <Box>
                <MultiFieldContainer>
                    <StyledFormControl width='50%'>
                        <label htmlFor={fieldPath}>
                            {translations.personalizationSettings!.globalRulesBasicRuleFieldLabel}
                        </label>
                        <Autocomplete
                            options={options}
                            isOptionEqualToValue={(option, value: unknown) => option.id === (value as string)}
                            value={field || null}
                            onChange={async (_, value) => {
                                const fieldValue = value as { label: string; id: string };
                                if (value) getFieldStats(fieldValue.id);
                                await setFieldValue(operatorPath, '=');
                                await setFieldValue(operandPath, []);
                                await setFieldValue(fieldPath, fieldValue?.id ?? '');
                                setRuleName(fieldValue?.id ?? '', '', []);

                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    fullWidth
                                    size='small'
                                    name={fieldPath}
                                    variant='outlined'
                                    value={field}
                                    error={!!(fieldTouched && fieldError)}
                                    placeholder={translations.personalizationSettings!.globalRulesBasicRuleFieldPlaceholder}
                                    helperText={<ErrorMessage name={fieldPath} />}
                                />
                            )}
                        />
                    </StyledFormControl>
                    <StyledFormControl width='50%'>
                        <label htmlFor="operator">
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
                            value={translations.personalizationSettings![`${operator || '='}-${fieldOperators.suffix}`] || ''}
                            error={!!(operatorTouched && operatorError)}
                            onChange={async (event: any) => {
                                await setFieldValue(operatorPath, event.target.value);
                                await setFieldValue(operandPath, ['>', '<'].includes(event.target.value)
                                    ? (operand?.[0] !== undefined
                                        ? [operand[0]]
                                        : [])
                                    : operand);
                                setRuleName(field, event.target.value, operand ?? []);
                            }}
                            defaultValue={translations.personalizationSettings![`${operator}-${fieldOperators.suffix}`]}
                            helperText={<ErrorMessage name={operatorPath} />}
                            title={translations.personalizationSettings![`${operator}-${fieldOperators.suffix}`]}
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
                </MultiFieldContainer>
                {field && <StyledFormControl width='100%'>
                    <label htmlFor="operand">
                        {translations.personalizationSettings!.globalRulesBasicRuleFieldValuesLabel}
                    </label>
                    <>
                        {fieldStats
                            && fieldStats[field]
                            && (
                                <>
                                    <AutocompleteWithAdd
                                        isMultiple={!isGreaterOrLessOperator}
                                        isNumericField={['integer', 'float'].includes(fieldMapByKeyId[fieldMapByKeyName[field]]?.type ?? '')}
                                        currentValue={operand}
                                        options={operandOptions.map(({ value }) => ({
                                            label: value.toString(),
                                            id: value,
                                        })) || []
                                        }
                                        renderTags={(value, getTagProps) => {
                                            const tags = value.map((option, index) => (
                                                <ChipContainer key={option.id}>
                                                    <Chip
                                                        label={
                                                            <EllipsisTooltip lineClamp={2}>
                                                                {option.label}
                                                            </EllipsisTooltip>
                                                        }
                                                        {...getTagProps({ index })}
                                                        deleteIcon={<Icons.Close />}
                                                    />
                                                    <Typography sx={{ fontSize: '12px' }}>
                                                        {
                                                            index < value.length - 1
                                                            && translations.personalizationSettings!.formFieldValuesSeperator
                                                        }
                                                    </Typography>
                                                </ChipContainer>
                                            ));
                                            return tags;
                                        }}
                                        handleChange={async (_event, newValue) => {
                                            let values: (string | number)[] = [];
                                            if (isGreaterOrLessOperator) {
                                                const val = newValue as { label: string; id: string | number; };
                                                values = [['integer', 'float'].includes(fieldMapByKeyId[fieldMapByKeyName[field]]?.type)
                                                    ? +val.id
                                                    : val.id];
                                            } else {
                                                values = newValue ? (newValue as { label: string; id: number }[]).map(val => {
                                                    return ['integer', 'float'].includes(fieldMapByKeyId[fieldMapByKeyName[field]]?.type) ? +val.id : val.id;
                                                }) : [];
                                            }
                                            await setFieldValue(operandPath, values);
                                            setRuleName(field, operator, values);
                                        }}
                                        placeholder={translations.personalizationSettings!.formFieldValuesPlaceholder}
                                        handleKeyDownSuccess={async (value: (string | number)[]) => {
                                            await setFieldValue(operandPath, value);
                                            setRuleName(field, operator, value);
                                        }}
                                        error={!!(operandTouched && operandError)}
                                        helperText={<ErrorMessage name={operandPath} />}
                                        handleDeleteChip={async (option) => {
                                            await setFieldValue(operandPath, operand.filter((val: string) => val !== option.id));
                                        }}
                                        addNewValueText={translations.personalizationSettings!.addNewValueText}
                                    />
                                </>
                            )
                        }
                    </>
                </StyledFormControl>
                }
            </Box >
        );
    };

export default BasicRule;
