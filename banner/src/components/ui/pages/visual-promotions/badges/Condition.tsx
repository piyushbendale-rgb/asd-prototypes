import { Rule } from '@/models/Badge';
import React, { useEffect, useMemo } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { getFieldStatsAction } from '@/store/fields/action';
import Box from '@/components/ui/common/elements/layout/Box';
import { ErrorMessage, FormikErrors, FormikTouched } from 'formik';
import { useAppDispatch, useFields, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { numericFieldOpeators, stringFieldOperators } from './constants';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { needsValue } from '@/components/ui/pages/visual-promotions/badges/helpers';
import { FormData } from '@/components/ui/pages/visual-promotions/badges/BadgesForm';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { MultiFieldContainer, ConditionFormControl } from '@/components/ui/pages/visual-promotions/badges/styles/BehaviorStep.style';

const Condition: React.FC<
    {
        index: number;
        values: FormData,
        errors: FormikErrors<FormData>,
        touched: FormikTouched<FormData>,
        onRemoveCondition?: () => void;
        setFieldValue: (
            _field: string,
            _value: any,
            _shouldValidate?: boolean
        ) => Promise<void | FormikErrors<FormData>>,
        setFieldTouched: (
            _field: string,
            _isTouched?: boolean,
            _shouldValidate?: boolean
        ) => Promise<void | FormikErrors<FormData>>,
    }
> = (
    {
        index = 0,
        values,
        errors,
        touched,
        onRemoveCondition,
        setFieldValue,
        setFieldTouched,
    }
) => {
        const { translations } = useTranslation();
        const { fields, fieldMapByKeyId, fieldMapByKeyName, fieldStats } = useFields();
        const allowedFields = useMemo(() => fields.filter((id) => {
            const f = fieldMapByKeyId[id];
            return f.searchable ||
                f.displayed ||
                f.faceted ||
                f.comparable ||
                f.sorted ||
                f.highlighted;
        }), [fields, fieldMapByKeyId]);
        const appDispatch = useAppDispatch();
        const fieldOperators = ['integer', 'float'].includes(fieldMapByKeyId[fieldMapByKeyName[values.rules.rules[index].field]]?.type ?? '')
            ? { operators: numericFieldOpeators, suffix: '-numericOperator' }
            : { operators: stringFieldOperators, suffix: '-stringOperator' };

        useEffect(() => {
            if (values.rules.rules[index].field) {
                getFieldStats(values.rules.rules[index].field);
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, []);

        const getFieldStats = (fieldName: string) => {
            if (!fieldStats[fieldName]) {
                appDispatch(getFieldStatsAction(fieldName));
            }
        };

        const doSort = (a: number | string, b: number | string) => {
            const numA = typeof a === 'string' && !isNaN(Number(a)) ? Number(a) : a;
            const numB = typeof b === 'string' && !isNaN(Number(b)) ? Number(b) : b;

            if (typeof numA === 'number' && typeof numB === 'number') {
                return numA - numB;
            }
            if (typeof a === 'string' && typeof b === 'string') {
                return a.toLowerCase().localeCompare(b.toLowerCase());

            }
            return 0;
        };

        const getFieldValuePlaceholder = () => {
            if (values.rules.rules[index].field && !fieldStats[values.rules.rules[index].field]) {
                if (needsValue(values.rules.rules[index].relationalOperator)) {
                    return 'Loading';
                } else {
                    return '';
                }
            }
            return translations.badges!.badgesFormRuleFieldOptionPlaceholder;
        };

        return (
            <>
                <MultiFieldContainer>
                    <ConditionFormControl width='35%'>
                        <label htmlFor={`rules.rules[${index}].field`}>
                            {translations.badges!.badgesFormBadgeApplyWhen}
                        </label>
                        <Autocomplete
                            options={allowedFields.map((field) => ({
                                label: `${fieldMapByKeyId[field].displayName} (${fieldMapByKeyId[field].key})`,
                                id: fieldMapByKeyId[field].key ?? '',
                            }))}
                            isOptionEqualToValue={(option) => option.id === values.rules.rules[index].field}
                            value={values.rules.rules[index].field || null}
                            onChange={async (_, value) => {
                                const fieldValue = value as { label: string; id: string };
                                if (fieldValue) getFieldStats(fieldValue.id);
                                await setFieldValue(`rules.rules[${index}].field`, fieldValue?.id ?? '');
                                await setFieldValue(`rules.rules[${index}].relationalOperator`, '');
                                await setFieldValue(`rules.rules[${index}].values`, []);
                                if (!fieldValue) {
                                    setFieldTouched(`rules.rules[${index}].field`, true);
                                }
                                setFieldTouched(`rules.rules[${index}].relationalOperator`, false);
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    fullWidth
                                    size="small"
                                    name={`rules.rules[${index}].field`}
                                    variant="outlined"
                                    value={values.labelValue}
                                    error={(touched.rules?.rules?.[index]?.field
                                        && !!(errors.rules?.rules?.[index] as FormikErrors<Rule>)?.field)}
                                    placeholder={translations.badges!.badgesFormRuleFieldOptionPlaceholder}
                                    helperText={<ErrorMessage name={`rules.rules[${index}].field`} />}
                                />
                            )}
                        />
                    </ConditionFormControl>
                    <ConditionFormControl width='25%'>
                        <label htmlFor={`rules.rules[${index}].relationalOperator`}>
                            {translations.badges!.badgesFormBadgeCondition}
                        </label>
                        <StandardSelect
                            displayEmpty
                            size="small"
                            disabled={values.rules.rules[index].field === ''}
                            name={`rules.rules[${index}].relationalOperator`}
                            fullWidth
                            className='display_empty'
                            variant="outlined"
                            renderValue={(selected: any) => {
                                return translations.badges![selected + fieldOperators.suffix];
                            }}
                            value={values.rules.rules[index].relationalOperator}
                            error={
                                !!((errors.rules?.rules?.[index] as FormikErrors<Rule>)?.relationalOperator
                                    && (touched.rules?.rules?.[index] as FormikErrors<Rule>)?.relationalOperator) ||
                                false
                            }
                            onChange={async (event: any) => {
                                await setFieldValue(`rules.rules.[${index}].relationalOperator`, event.target.value);
                                setFieldValue(`rules.rules[${index}].values`, []);
                                setFieldTouched(`rules.rules[${index}].values`, false);
                            }}
                            helperText={<ErrorMessage name={`rules.rules[${index}].relationalOperator`} />}
                            data-automationtestid={`form-rule-condition-dropdown-${index}`}
                            title={values.rules.rules[index].relationalOperator}
                        >
                            {fieldOperators.operators.map(
                                (operator) => (
                                    <MenuItem
                                        key={operator}
                                        value={operator}
                                    >
                                        {translations.badges![operator + fieldOperators.suffix]}
                                    </MenuItem>
                                ),
                            )}
                        </StandardSelect>
                    </ConditionFormControl>
                    <ConditionFormControl width='45%'>
                        <label htmlFor={`rules.rules[${index}].values[0]`}>
                            {translations.badges!.badgesFormBadgeFieldValue}
                        </label>
                        {
                            fieldStats
                                && fieldStats[values.rules.rules[index].field]
                                && fieldStats[values.rules.rules[index].field].length > 0
                                ? <Autocomplete
                                    freeSolo
                                    inputValue={values.rules.rules[index].values?.[0] ?? ''}
                                    onInputChange={(_, value) => {
                                        setFieldValue(`rules.rules[${index}].values`, value ? [value] : []);
                                    }}
                                    disabled={values.rules.rules[index].field === ''
                                        || values.rules.rules[index].relationalOperator === ''
                                        || !needsValue(values.rules.rules[index].relationalOperator)
                                    }
                                    options={[...fieldStats[values.rules.rules[index].field]]
                                        .sort((a, b) => doSort(a.value, b.value)).map((field) => ({
                                            label: field.value,
                                            id: field.value ?? '',
                                        }))}
                                    isOptionEqualToValue={(option) => option.id === values.rules.rules[index].values[0]}
                                    value={values.rules.rules[index].values?.[0] || null}
                                    onChange={async (_, value) => {
                                        const fieldValue = value as { label: string; id: string };
                                        setFieldValue(`rules.rules.[${index}].values`, fieldValue ? [fieldValue.id] : []);
                                    }}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            fullWidth
                                            size="small"
                                            name={`rules.rules[${index}].values[0]`}
                                            variant="outlined"
                                            error={
                                                !!((errors.rules?.rules?.[index] as FormikErrors<Rule>)?.values
                                                    && (touched.rules?.rules?.[index] as FormikErrors<Rule>)?.values) ||
                                                false
                                            }
                                            placeholder={translations.badges!.badgesFormRuleFieldOptionPlaceholder}
                                            helperText={<ErrorMessage
                                                name={Array.isArray((errors.rules?.rules?.[index] as FormikErrors<Rule>)?.values)
                                                    ? `rules.rules[${index}].values[0]`
                                                    : `rules.rules[${index}].values`} />}
                                            data-automationtestid={`form-rule-values-dropdown-${index}`}
                                        />
                                    )}
                                />
                                : <TextField
                                    fullWidth
                                    size="small"
                                    disabled={
                                        !values.rules.rules[index].relationalOperator
                                        || !needsValue(values.rules.rules[index].relationalOperator)
                                    }
                                    name={`rules.rules[${index}].values[0]`}
                                    variant="outlined"
                                    value={values.rules.rules[index].values?.[0] ?? ''}
                                    onChange={(event: any) => {
                                        setFieldValue(`rules.rules.[${index}].values`, [event.target.value]);
                                    }}
                                    error={
                                        !!touched.rules?.rules?.[index]?.values
                                        && Boolean((errors?.rules?.rules?.[index] as FormikErrors<Rule>)?.values ?? false)
                                    }
                                    // TODO: handle this with field stats placeholder when implemented at global level
                                    placeholder={getFieldValuePlaceholder()}
                                    helperText={<ErrorMessage
                                        name={Array.isArray((errors.rules?.rules?.[index] as FormikErrors<Rule>)?.values)
                                            ? `rules.rules[${index}].values[0]`
                                            : `rules.rules[${index}].values`
                                        } />}
                                />
                        }
                    </ConditionFormControl>
                    {
                        index > 0 ?
                            <Button
                                variant="text"
                                onClick={() => {
                                    onRemoveCondition?.();
                                }}
                                data-automationtestid={`form-remove-condition-button-${index}`}
                            >
                                <Icons.DoNotDisturbOnOutlined fontSize='medium' color="error" />
                            </Button>
                            :
                            <Box sx={{ paddingInline: '20px' }} />
                    }
                </MultiFieldContainer>
            </>
        );
    };

export default Condition;
