import React, { useMemo } from 'react';
import theme from '@/components/theme';
import { FormattedTemplate } from '@/models/Badge';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { ErrorMessage, FormikErrors, FormikTouched } from 'formik';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppSelector, useFields, useTranslation } from '@/store';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import Condition from '@/components/ui/pages/visual-promotions/badges/Condition';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { FormData } from '@/components/ui/pages/visual-promotions/badges/BadgesForm';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { ruleInitialValue } from '@/components/ui/pages/visual-promotions/badges/constants';
import { BadgeStepDetailsContainer, ConditionContainer, MultiFieldContainer, FormControl, AndOrContainer, AndOrButton } from '@/components/ui/pages/visual-promotions/badges/styles/BehaviorStep.style';

const BehaviorStep: React.FC<
    {
        values: FormData,
        touched: FormikTouched<FormData>,
        errors: FormikErrors<FormData>,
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
        addSecondCondition: boolean;
        setAddSecondCondition: (_val: boolean) => void;
    }
> = (
    {
        values,
        errors,
        touched,
        setFieldValue,
        setFieldTouched,
        addSecondCondition,
        setAddSecondCondition,
    }
) => {
        const { translations } = useTranslation();
        const { fields, fieldMapByKeyId } = useFields();
        const allowedFields = useMemo(() => fields.filter((id) => {
            const f = fieldMapByKeyId[id];
            return f.searchable ||
                f.displayed ||
                f.faceted ||
                f.comparable ||
                f.sorted ||
                f.highlighted;
        }), [fields, fieldMapByKeyId]);

        const badgesState = useAppSelector((state: RootState) => state.badgesState);
        const { templates } = badgesState;
        const labelTypes = [
            { value: 'text', label: translations.badges!.badgesFormLabelTypeTextOption },
            { value: 'field', label: translations.badges!.badgesFormLabelTypeFieldOption }
        ];
        const currentSelectedTemplate = templates?.find((t: FormattedTemplate) => t.id === values.templateId);

        const handleAddExtraConditionClick = () => {
            setFieldValue('rules.rules', [...values.rules.rules, { ...ruleInitialValue }]);
            setFieldValue('rules.logicalOperator', 'and');
            setAddSecondCondition(true);
        };

        const handleRemoveCondition = () => {
            setAddSecondCondition(false);
            setFieldValue('rules.logicalOperator', '');
            setFieldValue('rules.rules', [...values.rules.rules.slice(0, 1)]);
        };

        return (
            <>
                <BadgeStepDetailsContainer>
                    <Typography>
                        {translations.badges!.badgesFormBadgeBehaviorDescription}
                    </Typography>
                </BadgeStepDetailsContainer>
                <Box>
                    {currentSelectedTemplate?.labelConfig.enabled &&
                        <MultiFieldContainer sx={{ p: '0 32px' }}>
                            <FormControl>
                                <label htmlFor='labelType'>
                                    {translations.badges!.badgesFormBadgeLabelInput}
                                </label>
                                <StandardSelect
                                    displayEmpty
                                    name='labelType'
                                    fullWidth
                                    size="small"
                                    className='display_empty'
                                    variant="outlined"
                                    renderValue={(selected: any) => {
                                        if (selected.length === 0) {
                                            return <Typography sx={{ color: theme.palette.greyColor.dark }}>
                                                {translations.badges!.badgesFormLabelInputPlaceholder}
                                            </Typography>;
                                        }

                                        return labelTypes.find(labelType => labelType.value === selected)?.label;
                                    }}
                                    value={values.labelType}
                                    error={
                                        (errors.labelType && touched.labelType) ||
                                        false
                                    }
                                    onChange={(event: any) => {
                                        setFieldValue('labelType', event.target.value);
                                        setFieldValue('labelValue', '');
                                    }}
                                    helperText={<ErrorMessage name="labelType" />}
                                    data-automationtestid='form-badge-labelType-dropdown'
                                >
                                    {labelTypes.map(labelType => (
                                        <MenuItem value={labelType.value} key={labelType.value}>
                                            {labelType.label}
                                        </MenuItem>
                                    ))}
                                </StandardSelect>
                            </FormControl>
                            <FormControl>
                                <label htmlFor="labelValue">
                                    {values.labelType === 'text' && translations.badges!.badgesFormBadgeInputText}
                                    {values.labelType === 'field' && translations.badges!.badgesFormLabelTypeFieldOption}
                                </label>
                                {
                                    values.labelType === 'text' &&
                                    <TextField
                                        id="labelValue"
                                        name="labelValue"
                                        size="small"
                                        value={values.labelValue}
                                        onChange={(event: any) => {
                                            setFieldValue('labelValue', event.target.value);
                                        }}
                                        onBlur={(event: any) => {
                                            setFieldValue('labelValue', event.target.value.trim());
                                        }}
                                        onKeyDown={() => setFieldTouched('labelValue')}
                                        placeholder={translations.badges!.badgesFormLabelValueTextOptionPlaceholder}
                                        fullWidth
                                        variant="outlined"
                                        error={
                                            (errors.labelValue && touched.labelValue) ||
                                            false
                                        }
                                        helperText={<ErrorMessage name="labelValue" />}
                                        data-automationtestid='form-badge-labelValue-textfield'
                                    />
                                }
                                {
                                    values.labelType === 'field' &&
                                    <Autocomplete
                                        options={allowedFields.map((field) => ({
                                            label: `${fieldMapByKeyId[field].displayName} (${fieldMapByKeyId[field].name})`,
                                            id: fieldMapByKeyId[field].name ?? '',
                                        }))}
                                        size="small"
                                        isOptionEqualToValue={(option) => values.labelValue ? option.id === values.labelValue : true}
                                        value={values.labelValue || null}
                                        onChange={async (_, value) => {
                                            const fieldValue = value as { label: string; id: string | number; };
                                            await setFieldValue('labelValue', fieldValue?.id ?? '');
                                            if (!fieldValue) {
                                                setFieldTouched('labelValue', true);
                                            }
                                        }}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                fullWidth
                                                name="labelValue"
                                                variant="outlined"
                                                value={values.labelValue}
                                                error={touched.labelValue && Boolean(errors?.labelValue ?? false)}
                                                placeholder={translations.badges!.badgesFormLabelValueFieldOptionPlaceholder}
                                                helperText={<ErrorMessage name={'labelValue'} />}
                                            />
                                        )}
                                        data-automationtestid='form-badge-labelValue-field-dropdown'
                                    />
                                }
                            </FormControl>
                        </MultiFieldContainer>}
                    <ConditionContainer>
                        <Condition
                            values={values}
                            index={0}
                            touched={touched}
                            errors={errors}
                            setFieldValue={setFieldValue}
                            setFieldTouched={setFieldTouched}
                        />
                        {
                            addSecondCondition &&
                            <>
                                <AndOrContainer>
                                    <AndOrButton
                                        onClick={() => {
                                            setFieldValue('rules.logicalOperator', 'or');
                                        }}
                                        isSelected={values.rules.logicalOperator === 'or'}
                                        data-automationtestid='form-or-button'
                                    >
                                        <Icons.Shuffle fontSize='small' />
                                        {translations.badges!.badgesFormBadgeConditionOr}
                                    </AndOrButton>
                                    <AndOrButton
                                        onClick={() => {
                                            setFieldValue('rules.logicalOperator', 'and');
                                        }}
                                        isSelected={values.rules.logicalOperator === 'and'}
                                        data-automationtestid='form-and-button'
                                    >
                                        <Icons.Add fontSize='small' />
                                        {translations.badges!.badgesFormBadgeConditionAnd}
                                    </AndOrButton>
                                </AndOrContainer>
                                <Condition
                                    values={values}
                                    index={1}
                                    touched={touched}
                                    errors={errors}
                                    setFieldValue={setFieldValue}
                                    setFieldTouched={setFieldTouched}
                                    onRemoveCondition={handleRemoveCondition}
                                />
                            </>
                        }
                        {
                            !addSecondCondition &&
                            <Box>
                                <Button
                                    variant="outlined"
                                    onClick={handleAddExtraConditionClick}
                                    data-automationtestid='form-add-extra-condition-button'
                                >
                                    <Icons.Add fontSize='small' sx={{ mr: '8px' }} />
                                    {translations.badges!.badgesFormAddExtraConditionButtonLabel}
                                </Button>
                            </Box>
                        }
                    </ConditionContainer>
                </Box>
            </>
        );
    };

export default BehaviorStep;
