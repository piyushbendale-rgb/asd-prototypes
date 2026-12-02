import React, { useState } from 'react';
import { CSS } from '@dnd-kit/utilities';
import { HardSort } from '@/models/HardSort';
import { useSortable } from '@dnd-kit/sortable';
import { MenuItem, TextField } from '@mui/material';
import Icons from '@/components/ui/common/elements/Icons';
import { getFieldStatsAction } from '@/store/fields/action';
import Box from '@/components/ui/common/elements/layout/Box';
import NoData from '@/components/ui/common/no-data-box/Index';
import { useAppDispatch, useFields, useTranslation } from '@/store';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import EllipsisTooltip from '@/components/ui/common/ellipsis-tooltip/Index';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched } from 'formik';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { FormData } from '@/components/ui/pages/search-optimizations/background-configurations/hard-sorts/HardSortsForm';
import { BoostSortByOptions } from '@/components/ui/pages/search-optimizations/background-configurations/hard-sorts/constants';
import { IconButton, IconDrag, NoDataContainer, ChipContainer, SortingContainer, ChipWrapper, SortingOptionsContainer, Chip, SkeletonBox, ConditionFormControl, Container } from '@/components/ui/pages/search-optimizations/background-configurations/hard-sorts/styles/SortableBoost.style';

const SortableBoost: React.FC<
    {
        boost: HardSort;
        values: FormData,
        index: number;
        errors: FormikErrors<FormData>,
        touched: FormikTouched<FormData>,
        setFieldError: FormikHelpers<FormData>['setFieldError'];
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        setFieldTouched: (
            _field: string,
            _isTouched?: boolean,
            _shouldValidate?: boolean
        ) => Promise<void | FormikErrors<FormData>>,
    }
> = (
    {
        boost,
        values,
        index,
        errors,
        touched,
        setFieldValue,
        setFieldError,
        setFieldTouched
    }
) => {
        const { fields, fieldMapByKeyName, fieldMapByKeyId, fieldStats } = useFields();
        const { translations } = useTranslation();
        const appDispatch = useAppDispatch();
        const [operandInput, setOperandInput] = useState(String(boost.operand?.[0] ?? 0));

        const getFieldStats = (fieldName: string) => {
            if (!fieldStats[fieldName]) {
                appDispatch(getFieldStatsAction(fieldName));
            }
        };

        const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
            id: `${index}`,
            transition: {
                duration: 500,
                easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
            },
            animateLayoutChanges: () => false,
        });

        const baseStyle = CSS.Transform.toString(transform) ?? '';
        const transformStyle = baseStyle.includes('scaleY(')
            ? baseStyle.replace(/scaleY\([^)]+\)/, 'scaleY(1)')
            : baseStyle;

        const handleRemoveBoost = (index: number) => {
            const updatedBoosts = values.hardSortBoosts.filter((_, i) => i !== index);
            setFieldValue('hardSortBoosts', updatedBoosts);
        };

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
                    <IconDrag>
                    <Icons.DragIndicator {...listeners} />
                    </IconDrag>
                    <ConditionFormControl>
                        <Autocomplete
                            options={fields.map((field) => ({
                                label: `${fieldMapByKeyId[field].displayName} (${fieldMapByKeyId[field].name})`,
                                id: fieldMapByKeyId[field].name ?? '',
                            }))}
                            isOptionEqualToValue={(option) => option.id === values.hardSortBoosts[index].field}
                            value={
                                fields
                                    .map((field) => ({
                                        label: `${fieldMapByKeyId[field].displayName} (${fieldMapByKeyId[field].name})`,
                                        id: fieldMapByKeyId[field].name ?? '',
                                    }))
                                    .find(option => option.id === values.hardSortBoosts[index].field) ?? null
                            }
                            onChange={async (_, value) => {
                                const fieldValue = value as { label: string; id: string } | null;
                                if (fieldValue) {
                                    getFieldStats(fieldValue.id);
                                }
                                await setFieldValue(`hardSortBoosts[${index}].field`, fieldValue?.id ?? '');
                                await setFieldValue(`hardSortBoosts[${index}].operator`, '=');
                                await setFieldValue(`hardSortBoosts[${index}].operand`, []);
                                await setFieldTouched(`hardSortBoosts[${index}].operand`, true);
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    fullWidth
                                    size='small'
                                    variant='outlined'
                                    name={`hardSortBoosts[${index}].field`}
                                    value={boost.field}
                                    error={
                                        !!(
                                            (errors.hardSortBoosts?.[index] as FormikErrors<HardSort>)?.field &&
                                            touched.hardSortBoosts?.[index]?.field
                                        )}
                                    helperText={<ErrorMessage name={`hardSortBoosts[${index}].field`} />}
                                    placeholder={translations.badges!.badgesFormRuleFieldOptionPlaceholder}
                                />
                            )}
                        />
                        <Icons.ArrowRight sx={{ mb: '25px' }} />
                    </ConditionFormControl>
                    <SortingContainer>
                        <StandardSelect
                            size='small'
                            displayEmpty
                            value={values.hardSortBoosts[index].operator}
                            onChange={(event) => {
                                const newOperator = event.target.value as string;
                                const currentBoost = values.hardSortBoosts[index];

                                if (newOperator === '') {
                                    const updatedBoosts = values.hardSortBoosts.filter((_, i) => i !== index);
                                    const updatedSubSorts = [
                                        ...values.hardSortTieBreaker,
                                        { ...currentBoost, operator: newOperator, direction: 'asc' }
                                    ];

                                    setFieldValue('hardSortBoosts', updatedBoosts);
                                    setFieldValue('hardSortTieBreaker', updatedSubSorts);
                                } else {
                                    setFieldValue(`hardSortBoosts[${index}].operator`, newOperator);
                                    setFieldValue(`hardSortBoosts[${index}].operand`, []);
                                    if (['<', '>'].includes(newOperator)) {
                                        setFieldValue(`hardSortBoosts[${index}].operand`, [0]);
                                    }
                                }
                            }}
                        >
                            {Object.entries(BoostSortByOptions)
                                .filter(([operator]) => {
                                    if (['<', '>'].includes(operator))
                                        return ['integer', 'float'].includes(
                                            fieldMapByKeyId[fieldMapByKeyName?.[boost.field]]?.type);

                                    return true;
                                })
                                .map(([operator, option]) => (
                                    <MenuItem key={operator} value={operator}>
                                        {translations.hardSorts![`boostsottoption-option-${option}`]}
                                    </MenuItem>
                                ))
                            }
                        </StandardSelect>
                    </SortingContainer>
                    <SortingOptionsContainer direction={boost.direction}>
                        <Icons.ArrowRight sx={{ mb: '25px' }} />
                        {['<', '>'].includes(boost.operator) && boost.field ? (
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
                                    setOperandInput(numeric.toString());
                                    setFieldValue(`hardSortBoosts[${index}].operand`, [numeric]);
                                }}
                                error={
                                    Boolean(
                                        touched.hardSortBoosts?.[index]?.operand &&
                                        (errors.hardSortBoosts?.[index] as FormikErrors<HardSort>)?.operand
                                    )
                                }
                                helperText={<ErrorMessage name={`hardSortBoosts[${index}].operand`} />}
                            />
                        ) : fieldStats[boost.field]?.length > 0 && boost.field ? (
                            <ChipContainer>
                                <Autocomplete
                                    multiple
                                    limitTags={1}
                                    size='small'
                                    disableClearable
                                    value={
                                        (Array.isArray(boost.operand) ? boost.operand : [])
                                            .map((operandValue, i) => ({
                                                label: String(operandValue),
                                                id: i,
                                            }))
                                    }
                                    options={
                                        fieldStats[boost.field]?.map(({ value }, index) => ({
                                            label: value,
                                            id: index,
                                        })) || []
                                    }
                                    isOptionEqualToValue={(option, value) => option.label === value.label}
                                    onChange={(_event, newValue) => {
                                        const valuesArray = Array.isArray(newValue) ? newValue : [newValue];
                                        const operandValues = valuesArray
                                            .map((v) => {
                                                if (typeof v === 'string') return v;
                                                if (v && 'label' in v) return v.label;
                                                return '';
                                            })
                                            .filter((v) => v !== '');
                                        setFieldValue(`hardSortBoosts[${index}].operand`, operandValues);
                                        if (operandValues.length > 0) {
                                            setFieldError(`hardSortBoosts[${index}].operand`, undefined);
                                            setFieldTouched(`hardSortBoosts[${index}].operand`, false, false);
                                        }
                                    }}
                                    renderTags={() => null}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            fullWidth
                                            variant='outlined'
                                            error={
                                                Boolean(
                                                    touched.hardSortBoosts?.[index]?.operand &&
                                                    (errors.hardSortBoosts?.[index] as FormikErrors<HardSort>)?.operand
                                                )
                                            }
                                            helperText={<ErrorMessage name={`hardSortBoosts[${index}].operand`} />}
                                            placeholder={translations.hardSorts!.boostSelectvaluesPlaceholder}
                                        />
                                    )}
                                />
                            </ChipContainer>
                        ) : !fieldStats[boost.field] && boost.field ? (
                            <SkeletonBox><Skeleton /></SkeletonBox>
                        ) : (
                            <NoDataContainer hasError={Boolean(
                                touched.hardSortBoosts?.[index]?.operand &&
                                (errors.hardSortBoosts?.[index] as FormikErrors<HardSort>)?.operand
                            )}>
                                <NoData text={translations.hardSorts!.boostGropingFieldSortNoOptionPlaceholder}></NoData>
                                <Box><ErrorMessage name={`hardSortBoosts[${index}].operand`} /></Box>
                            </NoDataContainer>
                        )}
                        <IconButton
                            icon='RemoveCircleOutline'
                            onClick={() => handleRemoveBoost(index)}
                        />
                    </SortingOptionsContainer>
                </Container>
                {fieldStats[boost.field]?.length > 0 && ['=', '!='].includes(boost.operator) && (
                    <Box>
                        <ChipWrapper>
                            {(values.hardSortBoosts[index].operand as string[])?.map((operandValue, idx) => (
                                <Chip
                                    key={idx}
                                    size='small'
                                    label={<EllipsisTooltip>{operandValue}</EllipsisTooltip>}
                                    deleteIcon={<Icons.Close />}
                                    onDelete={() => {
                                        const updated = (values.hardSortBoosts[index].operand as string[]).filter((_, i) => i !== idx);
                                        setFieldValue(`hardSortBoosts[${index}].operand`, updated);
                                    }}
                                />
                            ))}
                        </ChipWrapper>
                    </Box>
                )}
            </Box>
        );
    };

export default SortableBoost;


