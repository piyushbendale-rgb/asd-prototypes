import sortBy from 'lodash/sortBy';
import isArray from 'lodash/isArray';
import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import isEqualWith from 'lodash/isEqualWith';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import { AdvancedRule, BasicRule } from '@/models/PersonalizationSettings';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { ExclusionRule, GlobalExclusions } from '@/models/PersonalizationSettingsGlobalExclusions';
import { isSetsEmpty } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/helpers';
import ConditionType from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ConditionType';
import { validationSchema } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ExcludedRules/validation-schema';
import { Container, FormControl, ErrorTypo } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ExcludedRules/styles/ExcludedRulesForm.style';
import { setEditingRuleAction, setFormAction, toggleShowEditorOpenErrorAction, updateExcludedRulesAction } from '@/store/personalization-settings-global-exclusions/action';

export type FormData = ExclusionRule & { rule?: string };

const ExcludedRulesForm: React.FC<{}> = () => {
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const { globalExclusions, editingRule, showEditorOpenError } = useAppSelector(
        (state: RootState) => state.personalizationSettingsGlobalExclusionsState
    );
    const { currentSelectedRule, formState } = useAppSelector(
        (state: RootState) => state.personalizationSettingsGlobalExclusionsState.excludedRules
    );
    const [dialogErrors, setDialogErrors] = useState<Array<string>>([]);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isMovingToBasicTab, setIsMovingToBasicTab] = useState<boolean>(false);
    const existingRule = globalExclusions?.exclusionRules.find((rule) => rule.name === currentSelectedRule);
    const initialValues: FormData = existingRule
        ? { ...existingRule }
        : {
            name: '',
            ruleType: 'basic',
            field: '',
            operand: [],
            operator: '='
        };

    const [activeTabIndex, setActiveTabIndex] = useState<number>(existingRule?.ruleType === 'advanced' ? 1 : 0);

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
            const baseGlobalExclusions: GlobalExclusions = globalExclusions ?? { version: 3, exclusionRules: [], inactiveRules: [] };
            if (formState.formType === 'edit') {
                const index = baseGlobalExclusions.exclusionRules.findIndex((rule) => rule.name === currentSelectedRule);
                await appDispatch(updateExcludedRulesAction({
                    ...baseGlobalExclusions,
                    exclusionRules: [
                        ...baseGlobalExclusions.exclusionRules.slice(0, index),
                        payload,
                        ...baseGlobalExclusions.exclusionRules.slice(index + 1)
                    ]
                }, { isGlobalExclusion: true, activeId: payload.name }));
            } else {
                await appDispatch(updateExcludedRulesAction({
                    ...baseGlobalExclusions,
                    exclusionRules: [
                        ...baseGlobalExclusions.exclusionRules,
                        payload
                    ]
                }, { isGlobalExclusion: true, activeId: payload.name }));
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
            return isEqualWith(sortBy(objValue, 'field'), sortBy(otherValue, 'field'));
        }
        return undefined;
    };

    const validateDuplicateRule = (values: FormData) => {
        const errors: { rule?: string } = {};
        const exclusionRules = currentSelectedRule
            ? globalExclusions?.exclusionRules.filter((rule) => rule.name !== currentSelectedRule) ?? []
            : globalExclusions?.exclusionRules ?? [];
        const matchesExisting = exclusionRules?.some((rule: ExclusionRule) => {
            const ruleObject = {
                field: (rule as BasicRule).field,
                operator: (rule as BasicRule).operator,
                operand: (rule as BasicRule).operand,
                sets: (rule as AdvancedRule).sets,
            };
            const ruleObjectfromValues = {
                field: (values as BasicRule).field,
                operator: (values as BasicRule).operator,
                operand: (values as BasicRule).operand,
                sets: (values as AdvancedRule).sets,
            };
            const matched = isEqualWith(ruleObject, ruleObjectfromValues, customMatcher) ||
                ((values as AdvancedRule).sets?.length === 1
                    ? isEqualWith({
                        field: (rule as BasicRule).field,
                        operator: (rule as BasicRule).operator,
                        operand: (rule as BasicRule).operand
                    }, {
                        field: ((values as AdvancedRule).sets[0] as BasicRule).field,
                        operator: ((values as AdvancedRule).sets[0] as BasicRule).operator,
                        operand: ((values as AdvancedRule).sets[0] as BasicRule).operand,
                    }, customMatcher)
                    : false) ||
                ((rule as AdvancedRule).sets?.length === 1
                    ? isEqualWith({
                        field: ((rule as AdvancedRule).sets[0] as BasicRule).field,
                        operator: ((rule as AdvancedRule).sets[0] as BasicRule).operator,
                        operand: ((rule as AdvancedRule).sets[0] as BasicRule).operand,
                    }, {
                        field: (values as BasicRule).field,
                        operator: (values as BasicRule).operator,
                        operand: (values as BasicRule).operand
                    }, customMatcher)
                    : false);
            return matched;
        });
        if (matchesExisting) {
            errors.rule = 'ruleExistsError';
        }
        return errors;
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
            {({ errors, setValues, values, touched, setFieldValue, setFieldTouched }) => {
                return (
                    <>
                        {/* Dialog Body */}
                        <Box data-dialog="body">
                            <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                            {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                            <Container>
                                <Typography>{translations.personalizationSettings!.globalRulesExcludedProductsFormSubTitle}</Typography>
                                <Box>
                                    <FormControl>
                                        <label htmlFor="ruleName">
                                            {translations.personalizationSettings!.globalRulesExcludedProductsFormRuleNameLabel}
                                        </label>
                                        <TextField
                                            id="ruleName"
                                            name="ruleName"
                                            size="small"
                                            value={values.name}
                                            onChange={async (event: any) => {
                                                const name = event.target.value;
                                                await setFieldValue('name', name);
                                            }}
                                            onBlur={(event) => {
                                                const name = event.target.value;
                                                setFieldValue('name', name.trim());
                                            }}
                                            onKeyDown={() => setFieldTouched('name')}
                                            placeholder={translations.personalizationSettings!.globalRulesExcludedProductsFormRuleNamePlaceholder}
                                            fullWidth
                                            variant="outlined"
                                            error={
                                                !!(errors.name && touched.name) ||
                                                false
                                            }
                                            helperText={<><ErrorMessage name="name" /></>}
                                            data-automationtestid='form-name-textfield'
                                        />
                                    </FormControl>
                                </Box>
                                <ConditionType
                                    path=''
                                    currentSelectedRuleName={currentSelectedRule ?? ''}
                                    activeTabIndex={activeTabIndex}
                                    editingRule={editingRule}
                                    onEditingRuleChange={(ruleId) => appDispatch(setEditingRuleAction(ruleId))}
                                    onShowEditorOpenErrorChange={(show) => appDispatch(toggleShowEditorOpenErrorAction(show))}
                                    onTabChange={async (tabValue: number) => {
                                        if (tabValue === 0) {
                                            const advancedRule = (values as AdvancedRule);
                                            if (advancedRule.sets.length < 2) {
                                                if (advancedRule.sets.length === 1) {
                                                    await setValues({ ...values, ...advancedRule.sets[0] });
                                                } else {
                                                    await setValues({
                                                        name: values.name,
                                                        ruleType: 'basic',
                                                        field: '',
                                                        operator: '',
                                                        operand: []
                                                    });
                                                }
                                                setActiveTabIndex(0);
                                                setFieldValue('setType', undefined);
                                                setFieldValue('sets', undefined);
                                            } else {
                                                setIsMovingToBasicTab(true);
                                            }
                                        } else {
                                            const basicRule = (values as BasicRule);
                                            setValues({
                                                name: values.name,
                                                ruleType: 'advanced',
                                                setType: 'all',
                                                sets: basicRule.field ? [{
                                                    field: basicRule.field,
                                                    operator: basicRule.operator,
                                                    operand: basicRule.operand,
                                                    ruleType: ''
                                                }] : []
                                            });
                                            setActiveTabIndex(1);
                                            if (basicRule.field) {
                                                appDispatch(setEditingRuleAction('sets[0]'));
                                            } else {
                                                appDispatch(setEditingRuleAction(''));
                                            }
                                        }
                                    }} />
                            </Container>
                            <Box>
                                {/* Show At least 1 rule required Error */}
                                {typeof (errors as AdvancedRule)?.sets !== 'undefined'
                                    && isSetsEmpty((errors as AdvancedRule)?.sets)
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
                                <Typography>{translations.personalizationSettings!.globalRulesExcludedProductsFormCancelButtonLabel}</Typography>
                            </Button>
                            <SubmitButton
                                isSaving={isSaving}
                                data-automationtestid='form-createbutton'
                            >
                                <Typography>
                                    {
                                        translations.personalizationSettings!.globalRulesExcludedProductsFormSaveButtonLabel
                                    }
                                </Typography>
                            </SubmitButton>
                        </Box>
                        <AlertDialog
                            loading={false}
                            openDialog={isMovingToBasicTab}
                            handleClose={(() => setIsMovingToBasicTab(false))}
                            handleAction={() => {
                                setValues({
                                    name: values.name,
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
        </DialogForm>
    );
};

export default ExcludedRulesForm;
