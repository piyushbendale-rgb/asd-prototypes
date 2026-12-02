import React, { useState } from 'react';
import { MenuItem } from '@mui/material';
import { CSS } from '@dnd-kit/utilities';
import { HardSort } from '@/models/HardSort';
import { useSortable } from '@dnd-kit/sortable';
import Icons from '@/components/ui/common/elements/Icons';
import { getFieldStatsAction } from '@/store/fields/action';
import Box from '@/components/ui/common/elements/layout/Box';
import { useAppDispatch, useFields, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched } from 'formik';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { FormData } from '@/components/ui/pages/search-optimizations/background-configurations/hard-sorts/HardSortsForm';
import { BoostSortByOptions } from '@/components/ui/pages/search-optimizations/background-configurations/hard-sorts/constants';
import { IconButton, IconDrag, SortingContainer, SortingOptionsContainer, ConditionFormControl, OrderButton, Container } from '@/components/ui/pages/search-optimizations/background-configurations/hard-sorts/styles/SortableBoost.style';

const SortableTieBreaker: React.FC<
    {
        boost: HardSort;
        index: number;
        values: FormData,
        errors: FormikErrors<FormData>,
        touched: FormikTouched<FormData>,
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
    }
> = (
    {
        boost,
        values,
        index,
        errors,
        touched,
        setFieldValue
    }
) => {
        const { fields, fieldMapByKeyName, fieldMapByKeyId, fieldStats } = useFields();
        const { translations } = useTranslation();
        const appDispatch = useAppDispatch();
        const [orderChangeHover, setOrderChangeHover] = useState(false);

        const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
            id: `${index}`,
            transition: {
                duration: 500,
                easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
            },
            animateLayoutChanges: () => false,
        });

        const getFieldStats = (fieldName: string) => {
            if (!fieldStats[fieldName]) {
                appDispatch(getFieldStatsAction(fieldName));
            }
        };

        const handleRemoveBoost = (index: number) => {
            const updatedBoosts = values.hardSortTieBreaker.filter((_, i) => i !== index);
            setFieldValue('hardSortTieBreaker', updatedBoosts);
        };

        return (
            <Box
                ref={setNodeRef}
                style={
                    {
                        transform: CSS.Transform.toString(transform),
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
                            isOptionEqualToValue={(option) => option.id === values.hardSortTieBreaker[index].field}
                            value={
                                fields
                                    .map((field) => ({
                                        label: `${fieldMapByKeyId[field].displayName} (${fieldMapByKeyId[field].name})`,
                                        id: fieldMapByKeyId[field].name ?? '',
                                    }))
                                    .find(option => option.id === values.hardSortTieBreaker[index].field) ?? null
                            }
                            onChange={async (_, value) => {
                                const fieldValue = value as { label: string; id: string } | null;
                                if (fieldValue) {
                                    getFieldStats(fieldValue.id);
                                }
                                await setFieldValue(`hardSortTieBreaker[${index}].field`, fieldValue?.id ?? '');
                                await setFieldValue(`hardSortTieBreaker[${index}].operator`, '');
                                await setFieldValue(`hardSortTieBreaker[${index}].operand`, []);
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    fullWidth
                                    size='small'
                                    variant='outlined'
                                    name={`hardSortTieBreaker[${index}].field`}
                                    value={boost.field}
                                    error={!!(
                                        (errors.hardSortTieBreaker?.[index] as FormikErrors<HardSort>)?.field &&
                                        touched.hardSortTieBreaker?.[index]?.field
                                    )}
                                    helperText={<ErrorMessage name={`hardSortTieBreaker[${index}].field`} />}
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
                            value={values.hardSortTieBreaker[index].operator}
                            onChange={(event) => {
                                const newOperator = event.target.value as string;
                                const currentBoost = values.hardSortTieBreaker[index];

                                if (newOperator !== 'sorted') {
                                    const updatedSubSorts = values.hardSortTieBreaker.filter((_, i) => i !== index);
                                    const newBoost: HardSort = {
                                        field: currentBoost.field,
                                        operator: newOperator,
                                        direction: '',
                                        operand: ['<', '>'].includes(newOperator) ? ['0'] : [],
                                    };
                                    const updatedBoosts: HardSort[] = [...values.hardSortBoosts, newBoost];
                                    setFieldValue('hardSortTieBreaker', updatedSubSorts);
                                    setFieldValue('hardSortBoosts', updatedBoosts);
                                } else {
                                    // Change operator in tie-breaker
                                    setFieldValue(`hardSortTieBreaker[${index}].operator`, newOperator);
                                    setFieldValue(`hardSortTieBreaker[${index}].operand`, []);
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
                        <Icons.ArrowRight />
                        <OrderButton
                            variant='outlined'
                            onClick={() => {
                                const newDirection = boost.direction === 'asc' ? 'desc' : 'asc';
                                setFieldValue(`hardSortTieBreaker[${index}].direction`, newDirection);
                            }}
                            endIcon={orderChangeHover ? <Icons.Autorenew /> : <Icons.Sort />}
                            onMouseEnter={() => setOrderChangeHover(true)}
                            onMouseLeave={() => setOrderChangeHover(false)}
                        >
                            {translations.hardSorts![`boostsottoption-option-${boost.direction}`]}
                        </OrderButton>
                        <IconButton
                            icon='RemoveCircleOutline'
                            sx={{ m: 0 }}
                            onClick={() => handleRemoveBoost(index)} />
                    </SortingOptionsContainer>
                </Container>
            </Box>
        );
    };

export default SortableTieBreaker;
