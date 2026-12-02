
import dayjs from 'dayjs';
import sortBy from 'lodash/sortBy';
import isArray from 'lodash/isArray';
import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import isEqualWith from 'lodash/isEqualWith';
import { LocalizationProvider } from '@mui/x-date-pickers';
import Box from '@/components/ui/common/elements/layout/Box';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import { BoostRule } from '@/models/PersonalizationSettingsBoostRules';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { AdvancedRule, BasicRule } from '@/models/PersonalizationSettings';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import DateTimePicker from '@/components/ui/common/elements/input/DateTimePicker';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { isSetsEmpty } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/helpers';
import ConditionType from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ConditionType';
import { validationSchema } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BoostedProducts/validation-schema';
import { createOrUpdateBoostRulesAction, setEditingRuleAction, setFormAction, toggleShowEditorOpenErrorAction } from '@/store/personalization-settings-boost-rules/action';
import { Container, FormControl, LocalizationBox, ErrorTypo } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BoostedProducts/styles/BoostedRulesForm.style';

export type FormData = BoostRule;

const levelOptions = [
    'low',
    'medium',
    'high',
];

const BoostedRulesForm: React.FC<{}> = () => {
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const {
        boostRules,
        currentSelectedRule,
        formState,
        editingRule,
        showEditorOpenError
    } = useAppSelector((state: RootState) => state.personalizationSettingsBoostRulesState);
    const [dialogErrors, setDialogErrors] = useState<Array<string>>([]);
    const [isMovingToBasicTab, setIsMovingToBasicTab] = useState<boolean>(false);
    const [activeTabIndex, setActiveTabIndex] = useState<number>(currentSelectedRule?.rule.ruleType === 'advanced' ? 1 : 0);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();

    const handleCloseForm = () => {
        appDispatch(setFormAction({ type: 'CLOSE_FORM' }));
        appDispatch(setEditingRuleAction(''));
        appDispatch(toggleShowEditorOpenErrorAction(false));
    };

    const handleSubmit = async (payload: FormData) => {
        try {
            if (editingRule) {
                appDispatch(toggleShowEditorOpenErrorAction(true));
                return;
            }
            setIsSaving(true);
            setDialogErrors([]);
            const baseBoostRules = boostRules ?? { version: 1, rules: [] };
            if (formState.formType === 'edit') {
                const index = baseBoostRules.rules.findIndex((rule) => rule.name === currentSelectedRule?.name);
                await appDispatch(
                    createOrUpdateBoostRulesAction({
                        ...baseBoostRules,
                        rules: [
                            ...baseBoostRules.rules.slice(0, index),
                            payload,
                            ...baseBoostRules.rules.slice(index + 1)
                        ]
                    }, payload.name)
                );
            } else {
                await appDispatch(createOrUpdateBoostRulesAction({
                    ...baseBoostRules,
                    rules: [
                        ...baseBoostRules.rules,
                        payload
                    ]
                }, payload.name));
            }
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    const customMatcher = (objValue: unknown, otherValue: unknown) => {
        if (isArray(objValue) && isArray(otherValue)) {
            return isEqualWith(sortBy(objValue), sortBy(otherValue));
        }
        return undefined;
    };

    // TODO: Check if this can be moved inside validation-schema and why it is being used here
    const validateDuplicateRule = (values: FormData) => {
        const errors: { rule?: string } = {};
        const rulesToValidate = currentSelectedRule
            ? boostRules?.rules.filter((rule) => rule.name !== currentSelectedRule?.name) ?? []
            : boostRules?.rules ?? [];
        const matchesExisting = rulesToValidate.some((rule) => {
            return isEqualWith(rule.rule, values.rule, customMatcher) ||
                ((values.rule as AdvancedRule).sets?.length === 1
                    ? isEqualWith({
                        field: (rule.rule as BasicRule).field,
                        operator: (rule.rule as BasicRule).operator,
                        operand: (rule.rule as BasicRule).operand
                    }, {
                        field: ((values.rule as AdvancedRule).sets[0] as BasicRule).field,
                        operator: ((values.rule as AdvancedRule).sets[0] as BasicRule).operator,
                        operand: ((values.rule as AdvancedRule).sets[0] as BasicRule).operand,
                    }, customMatcher)
                    : false) ||
                ((rule.rule as AdvancedRule).sets?.length === 1
                    ? isEqualWith({
                        field: ((rule.rule as AdvancedRule).sets[0] as BasicRule).field,
                        operator: ((rule.rule as AdvancedRule).sets[0] as BasicRule).operator,
                        operand: ((rule.rule as AdvancedRule).sets[0] as BasicRule).operand,
                    }, {
                        field: (values.rule as BasicRule).field,
                        operator: (values.rule as BasicRule).operator,
                        operand: (values.rule as BasicRule).operand
                    }, customMatcher)
                    : false);
        });
        if (matchesExisting) {
            errors.rule = 'ruleExistsError';
        }
        return errors;
    };

    const initialValues: FormData = {
        name: currentSelectedRule?.name ?? '',
        level: currentSelectedRule?.level ?? 'low',
        startDate: currentSelectedRule?.startDate ?? Date.now(),
        endDate: currentSelectedRule?.endDate,
        rule: currentSelectedRule?.rule ?? {
            ruleType: 'basic',
            field: '',
            operand: [],
            operator: '='
        }
    };
    return (
        <DialogForm
            initialValues={initialValues}
            validate={validateDuplicateRule}
            validationSchema={() => validationSchema(translations)}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.personalizationSettings!.globalRulesdiscardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.personalizationSettings!.globalRulesDiscardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.personalizationSettings!.globalRulesdiscardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.personalizationSettings!.globalRulesdiscardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, setFieldValue, setFieldTouched }) => {
                return (
                    <>
                        {/* Dialog Body */}
                        <Box data-dialog="body">
                            <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                            {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                            <Container sx={{ m: '12px 32px 0 32px' }}>
                                <Typography>{translations.personalizationSettings!.globalRulesBoostedProductsFormSubTitleLine1}</Typography>
                                <Typography>{translations.personalizationSettings!.globalRulesBoostedProductsFormSubTitleLine2}</Typography>
                                <Box sx={{ mt: '12px' }}>
                                    <FormControl>
                                        <label htmlFor="ruleName">
                                            {translations.personalizationSettings!.globalRulesBoostedProductsFormRuleNameLabel}
                                        </label>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            id="ruleName"
                                            name="ruleName"
                                            variant="outlined"
                                            value={values.name}
                                            onChange={async (event) => {
                                                const name = event.target.value;
                                                await setFieldValue('name', name);
                                            }}
                                            onBlur={(event) => {
                                                const name = event.target.value;
                                                setFieldValue('name', name.trim());
                                            }}
                                            onKeyDown={() => setFieldTouched('name')}
                                            placeholder={translations.personalizationSettings!.globalRulesBoostedProductsFormRuleNamePlaceholder}
                                            error={
                                                !!(errors.name && touched.name) ||
                                                false
                                            }
                                            helperText={<ErrorMessage name="name" />}
                                            data-automationtestid='form-name-textfield'
                                        />
                                    </FormControl>
                                </Box>
                                <LocalizationProvider
                                    dateAdapter={AdapterDayjs}
                                    localeText={{ okButtonLabel: translations.personalizationSettings!.globalRulesDateSelectorOkButtonLabel }}
                                >
                                    <LocalizationBox>
                                        <FormControl>
                                            <label htmlFor="level">
                                                {translations.personalizationSettings!.globalRulesBoostedProductsFormBoostLevelLabel}
                                            </label>
                                            <StandardSelect
                                                fullWidth
                                                size="small"
                                                displayEmpty
                                                name='class'
                                                variant="outlined"
                                                value={values.level}
                                                error={touched.level && Boolean(errors?.level ?? false)}
                                                onChange={async (event: any) => {
                                                    await setFieldValue('level', event.target.value);
                                                }}
                                                helperText={<ErrorMessage name="level" />}
                                            >
                                                {levelOptions.map((level) => (
                                                    <MenuItem key={level} value={level}>
                                                        {translations.personalizationSettings![`globalRulesBoostedProductsLevel_${level}`]}
                                                    </MenuItem>
                                                ))}
                                            </StandardSelect>
                                        </FormControl>
                                        <FormControl>
                                            <label htmlFor="startDate">
                                                {translations.personalizationSettings!.globalRulesBoostedProductsFormStartDateLabel}
                                            </label>
                                            <DateTimePicker
                                                name="startDate"
                                                views={['year', 'month', 'day']}
                                                minDateTime={dayjs()}
                                                disablePast
                                                slot={{
                                                    textField: {
                                                        size: 'small',
                                                        placeholder: translations.personalizationSettings!.globalRulesBoostedProductsFormDatePlaceholder,
                                                        helperText: <ErrorMessage name="startDate" />,
                                                        error: (errors?.startDate && touched?.startDate) ||
                                                            false
                                                    },
                                                }}
                                                value={values.startDate ? dayjs(values.startDate) : null}
                                                onChange={async (value) => {
                                                    const now = dayjs();
                                                    const selectedLocal = value ? value?.local() : dayjs().local();

                                                    const updateDateTime =
                                                        selectedLocal?.isBefore(now, 'minute')
                                                            ? selectedLocal?.
                                                                hour(now.hour())
                                                                .minute(now.minute())
                                                                .second(now.second())
                                                            : selectedLocal;
                                                    await setFieldValue('startDate', updateDateTime ? updateDateTime.utc().valueOf() : null);
                                                    setFieldTouched('startDate', true);
                                                    if (values.endDate) {
                                                        setFieldTouched('endDate', true);
                                                    }
                                                }}
                                            />
                                        </FormControl>
                                        <FormControl>
                                            <label htmlFor="endDate">
                                                {translations.personalizationSettings!.globalRulesBoostedProductsFormEndDateLabel}
                                            </label>
                                            <DateTimePicker
                                                name="endDate"
                                                minDateTime={dayjs()}
                                                views={['year', 'month', 'day']}
                                                disablePast
                                                slot={{
                                                    textField: {
                                                        size: 'small',
                                                        placeholder: translations.personalizationSettings!.globalRulesBoostedProductsFormDateForeverOption,
                                                        helperText: <ErrorMessage name="endDate" />,
                                                        error: (errors?.endDate && touched?.endDate) ||
                                                            false
                                                    },
                                                }}
                                                value={values.endDate ? dayjs(values.endDate).local() : null}
                                                onChange={async (value) => {
                                                    // To pass to backend local to UTC
                                                    const now = dayjs(); // current local time
                                                    const selectedLocal = value?.local();

                                                    const updateDateTime =
                                                        selectedLocal?.isBefore(now, 'minute')
                                                            ? selectedLocal?.
                                                                hour(now.hour())
                                                                .minute(now.minute())
                                                                .second(now.second())
                                                            : selectedLocal;
                                                    await setFieldValue('endDate', updateDateTime ? updateDateTime.utc().valueOf() : null);
                                                    setFieldTouched('endDate', true);
                                                }}
                                            />
                                        </FormControl>
                                    </LocalizationBox>
                                </LocalizationProvider>
                                <ConditionType
                                    currentSelectedRuleName={currentSelectedRule?.name ?? ''}
                                    activeTabIndex={activeTabIndex}
                                    editingRule={editingRule}
                                    onEditingRuleChange={(ruleId) => appDispatch(setEditingRuleAction(ruleId))}
                                    onShowEditorOpenErrorChange={(show) => appDispatch(toggleShowEditorOpenErrorAction(show))}
                                    onTabChange={async (tabValue: number) => {
                                        if (tabValue === 0) {
                                            const advancedRule = (values.rule as AdvancedRule);
                                            if (advancedRule.sets.length < 2) {
                                                if (advancedRule.sets.length === 1) {
                                                    await setFieldValue('rule', { ...advancedRule.sets[0] });
                                                } else {
                                                    await setFieldValue('rule', { ruleType: 'basic', field: '', operator: '', operand: [] });
                                                }
                                                setActiveTabIndex(0);
                                                setFieldValue('setType', undefined);
                                                setFieldValue('sets', undefined);
                                            } else {
                                                setIsMovingToBasicTab(true);
                                            }
                                        } else {
                                            setFieldValue('rule', {
                                                ruleType: 'advanced',
                                                setType: 'all',
                                                sets: (values.rule as BasicRule).field ? [{
                                                    ...values.rule,
                                                    ruleType: ''
                                                }] : []
                                            });
                                            setActiveTabIndex(1);
                                            if ((values.rule as BasicRule).field) {
                                                appDispatch(setEditingRuleAction('rule.sets[0]'));
                                            } else {
                                                appDispatch(setEditingRuleAction(''));
                                            }
                                        }
                                    }} />
                            </Container>
                            <Box>
                                {/* Show At least 1 rule required Error */}
                                {typeof (errors?.rule as AdvancedRule)?.sets !== 'undefined'
                                    && isSetsEmpty((errors?.rule as AdvancedRule)?.sets)
                                    && (
                                        <ErrorTypo className='Mui-error'>
                                            {translations.personalizationSettings!.minRuleRequiredMessage}
                                        </ErrorTypo>
                                    )
                                }
                                {(errors && (errors.rule as string) === 'ruleExistsError')
                                    && (
                                        <ErrorTypo className='Mui-error'>
                                            {translations.personalizationSettings!.similarRuleExistsMessage}
                                        </ErrorTypo>
                                    )
                                }
                                {/* Show Editor Open Error */}
                                {
                                    showEditorOpenError
                                    && <ErrorTypo className='Mui-error'>
                                        {translations.personalizationSettings!.someEditorsOpenPleaseCloseMessage}
                                    </ErrorTypo>
                                }
                            </Box>
                        </Box>
                        {/* Dialog Action */}
                        <Box data-dialog="action">
                            <Button
                                variant="outlined"
                                onClick={() => formState.edited
                                    ? appDispatch(setFormAction({ type: 'OPEN_DISCARD_DIALOG' }))
                                    : handleCloseForm()}
                                data-automationtestid='form-cancelbutton'
                            >
                                <Typography>{translations.personalizationSettings!.globalRulesBoostedProductsFormCancelButtonLabel}</Typography>
                            </Button>
                            <SubmitButton
                                isSaving={isSaving}
                                data-automationtestid='form-createbutton'
                            >
                                <Typography>
                                    {
                                        translations.personalizationSettings!.globalRulesBoostedProductsFormSaveButtonLabel
                                    }
                                </Typography>
                            </SubmitButton>
                        </Box >
                        <AlertDialog
                            loading={false}
                            openDialog={isMovingToBasicTab}
                            handleClose={(() => setIsMovingToBasicTab(false))}
                            handleAction={() => {
                                setFieldValue('rule', {
                                    ruleType: 'basic',
                                    field: '',
                                    operator: '',
                                    operand: []
                                });
                                setActiveTabIndex(0);
                                setIsMovingToBasicTab(false);
                                setFieldValue('setType', undefined);
                                setFieldValue('sets', undefined);
                            }}
                            title={translations.personalizationSettings!.movingFromAdvancedToBasicRuleDialogTitle}
                            disagreeText={translations.personalizationSettings!.movingFromAdvancedToBasicRuleDisagreeButtonText}
                            agreeText={translations.personalizationSettings!.movingFromAdvancedToBasicRuleAgreeButtonText}
                            confirmationText={translations.personalizationSettings!.movingFromAdvancedToBasicRuleConfirmationText}
                        />
                    </>
                );
            }
            }
        </DialogForm >
    );
};

export default BoostedRulesForm;
