import sortBy from 'lodash/sortBy';
import isArray from 'lodash/isArray';
import flatten from 'lodash/flatten';
import theme from '@/components/theme';
import React, { useState } from 'react';
import isEqualWith from 'lodash/isEqualWith';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { AdvancedRule, BasicRule } from '@/models/PersonalizationSettings';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { BasicContextGroupRule, ContextualGroupRule } from '@/models/PersonalizationSettingsContextualGroupings';
import { validationSchema } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/validation-schema';
import MultiGroupTabContent from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/MultiGroupTabContent';
import SingleGroupTabContent from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/SingleGroupTabContent';
import { ErrorTypo } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/styles/ContextualGroupsForm.style';
import { setEditingRuleAction, setFormAction, toggleShowEditorOpenErrorAction, createOrUpdateContextualGroupingsAction } from '@/store/personalization-settings-contextual-groupings/action';

export type FormData = ContextualGroupRule;

const ContextualGroupsForm: React.FC<{}> = () => {
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const {
        contextualGroupings,
        currentSelectedGlobalContextualGroup,
        globalContextualGroupsFormState,
        editingRule
    } = useAppSelector((state: RootState) => state.personalizationSettingsContextualGroupingsState);
    const [dialogErrors, setDialogErrors] = useState<Array<string>>([]);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    const existingRule = contextualGroupings?.ruleGroups.find((group) => group.find(rule => rule.name === currentSelectedGlobalContextualGroup));
    const existingRuleItem = existingRule?.find(rule => rule.name === currentSelectedGlobalContextualGroup);
    const initialValues: FormData = existingRuleItem
        ? { ...existingRuleItem }
        : {
            name: '',
            type: 'multi',
            field: ''
        };

    const [activeGroupTabIndex, setActiveGroupTabIndex] = useState<number>(existingRule?.[0]?.type === 'single' ? 1 : 0);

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
            if (contextualGroupings) {
                if (globalContextualGroupsFormState.formType === 'edit') {
                    const groupIndex = contextualGroupings?.ruleGroups.findIndex((rule) => rule.find(rule => rule.name === currentSelectedGlobalContextualGroup));
                    const index = contextualGroupings?.ruleGroups[groupIndex].findIndex((rule) => rule.name === currentSelectedGlobalContextualGroup);
                    await appDispatch(createOrUpdateContextualGroupingsAction({

                        ...contextualGroupings,
                        ruleGroups: [
                            ...contextualGroupings.ruleGroups.slice(0, groupIndex),
                            [
                                ...contextualGroupings.ruleGroups[groupIndex].slice(0, index),
                                payload,
                                ...contextualGroupings.ruleGroups[groupIndex].slice(index + 1)
                            ],
                            ...contextualGroupings.ruleGroups.slice(groupIndex + 1)
                        ]

                    }));
                } else {
                    await appDispatch(createOrUpdateContextualGroupingsAction({
                        ...contextualGroupings,
                        ruleGroups: [
                            ...contextualGroupings.ruleGroups,
                            [payload]
                        ]

                    }));
                }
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

    const validateDuplicateRule = (values: FormData) => {
        const errors: { rule?: string } = {};
        const flattened = flatten(contextualGroupings?.ruleGroups || []);

        const ruleGroups = currentSelectedGlobalContextualGroup
            ? flattened.filter((rule) => rule.name !== currentSelectedGlobalContextualGroup)
            : flatten(contextualGroupings?.ruleGroups || []);

        const matchesExisting = ruleGroups?.some((rule) => {
            if (rule.type === 'single') {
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

                return isEqualWith(ruleObject, ruleObjectfromValues, customMatcher) ||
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
            }
            return isEqualWith((rule as BasicContextGroupRule).field, (values as BasicContextGroupRule).field, customMatcher);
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
            DiscardConfirmationOpenDialog={globalContextualGroupsFormState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.personalizationSettings!.globalRulesdiscardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.personalizationSettings!.globalRulesDiscardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.personalizationSettings!.globalRulesdiscardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.personalizationSettings!.globalRulesdiscardChangesDialogDisagreeButtonText}
        >
            {({ values, touched, resetForm, errors }) => {
                return (
                    <>
                        {/* Dialog Body */}
                        <Box data-dialog="body">
                            <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                            {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                            <Box sx={{ m: '12px 32px 0 32px' }}>
                                <Tabs
                                    value={activeGroupTabIndex}
                                    onChange={async (_e, newValue) => {
                                        if (newValue === 0) {
                                            await resetForm({
                                                values: {
                                                    name: values.name,
                                                    type: 'multi',
                                                    field: (values as BasicContextGroupRule).field,
                                                }, touched
                                            });
                                        } else {
                                            await resetForm({
                                                values: {
                                                    name: values.name,
                                                    type: 'single',
                                                    ruleType: 'basic',
                                                    field: (values as BasicContextGroupRule).field,
                                                    operator: '',
                                                    operand: []
                                                }, touched
                                            });
                                        }
                                        setActiveGroupTabIndex(newValue);
                                    }}
                                    sx={{ borderBottom: `1px solid ${theme.palette.athos.custom07}` }}
                                >
                                    <Tab
                                        label={translations.personalizationSettings!.globalRulesContextualGroupsMultiGroupTabTitle}
                                    />
                                    <Tab
                                        label={translations.personalizationSettings!.globalRulesContextualGroupsSingleGroupTabTitle}
                                    />
                                </Tabs>
                                <TabPanel value={activeGroupTabIndex} index={0}>
                                    <MultiGroupTabContent />
                                </TabPanel>
                                <TabPanel value={activeGroupTabIndex} index={1}>
                                    <SingleGroupTabContent />
                                </TabPanel>
                            </Box>
                            {(errors && ((errors as { rule: string }).rule) === 'ruleExistsError')
                                && (
                                    <Box sx={{ p: { margin: '0px' } }}>
                                        <ErrorTypo className='Mui-error'>
                                            {translations.personalizationSettings!.similarRuleExistsMessage}
                                        </ErrorTypo>
                                    </Box>
                                )
                            }
                        </Box>
                        {/* Dialog Action */}
                        <Box data-dialog="action">
                            <Button
                                variant="outlined"
                                onClick={() => globalContextualGroupsFormState.edited
                                    ? appDispatch(setFormAction({ type: 'OPEN_DISCARD_DIALOG' }))
                                    : handleCloseForm()}
                                data-automationtestid='form-cancelbutton'
                            >
                                <Typography>{translations.personalizationSettings!.globalRulesContextualGroupsFormCancelButtonLabel}</Typography>
                            </Button>
                            <SubmitButton
                                isSaving={isSaving}
                                data-automationtestid='form-createbutton'
                            >
                                <Typography>
                                    {translations.personalizationSettings!.globalRulesContextualGroupsFormSaveButtonLabel}
                                </Typography>
                            </SubmitButton>
                        </Box>
                    </>
                );
            }
            }
        </DialogForm >
    );
};

export default ContextualGroupsForm;
