import React, { useState } from 'react';
import { ErrorMessage, useFormikContext } from 'formik';
import Box from '@/components/ui/common/elements/layout/Box';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import { useAppDispatch, useAppSelector, useTranslation } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { AdvancedRule, BasicRule } from '@/models/PersonalizationSettings';
import { isSetsEmpty } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/helpers';
import ConditionType from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ConditionType';
import { setEditingRuleAction, toggleShowEditorOpenErrorAction } from '@/store/personalization-settings-contextual-groupings/action';
import { FormData } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/ContextualGroupsForm';
import { Container, ErrorTypo, FormControl } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/styles/SingleGroupTabContent.style';

const SingleGroupTabContent: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const { currentSelectedGlobalContextualGroup, editingRule, showEditorOpenError } = useAppSelector(
        state => state.personalizationSettingsContextualGroupingsState
    );
    const { values, errors, setValues, touched, setFieldValue, setFieldTouched } = useFormikContext<FormData>();
    const [isMovingToBasicTab, setIsMovingToBasicTab] = useState<boolean>(false);
    const [activeTabIndex, setActiveTabIndex] = useState<number>((values as AdvancedRule)?.ruleType === 'advanced' ? 1 : 0);

    return (
        <Container>
            <Typography>{translations.personalizationSettings!.globalRulesContextualGroupsSingleGroupSubtitle}</Typography>
            <Box>
                <FormControl sx={{ width: '100%' }}>
                    <label htmlFor="ruleName">
                        {translations.personalizationSettings!.globalRulesContextualGroupsFormRuleNameLabel}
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
                        placeholder={translations.personalizationSettings!.globalRulesContextualGroupsFormRuleNamePlaceholder}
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
                currentSelectedRuleName={currentSelectedGlobalContextualGroup ?? ''}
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
                                    ...values,
                                    ruleType: 'basic',
                                    field: '',
                                    operator: '',
                                    operand: []
                                });
                            }
                            setActiveTabIndex(0);
                        } else {
                            setIsMovingToBasicTab(true);
                        }
                        setFieldValue('setType', undefined);
                        setFieldValue('sets', undefined);
                    } else {
                        const basicRule = (values as BasicRule);
                        setValues({
                            name: values.name,
                            type: values.type,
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
            <AlertDialog
                loading={false}
                openDialog={isMovingToBasicTab}
                handleClose={(() => setIsMovingToBasicTab(false))}
                handleAction={() => {
                    setValues({
                        name: values.name,
                        type: values.type,
                        ruleType: 'basic',
                        field: '',
                        operator: '',
                        operand: []
                    });
                    setActiveTabIndex(0);
                    setIsMovingToBasicTab(false);
                }}
                title={translations.personalizationSettings!.movingFromAdvancedToBasicRuleDialogTitle}
                disagreeText={translations.personalizationSettings!.movingFromAdvancedToBasicRuleDisagreeButtonText}
                agreeText={translations.personalizationSettings!.movingFromAdvancedToBasicRuleAgreeButtonText}
                confirmationText={translations.personalizationSettings!.movingFromAdvancedToBasicRuleConfirmationText}
            />
            <Box sx={{ '& > p': { m: ' 6px 0 10px 0' } }}>
                {/* Show At least 1 rule required Error */}
                {typeof (errors as AdvancedRule)?.sets !== 'undefined'
                    && isSetsEmpty((errors as AdvancedRule)?.sets)
                    && (
                        <ErrorTypo className='Mui-error'>
                            {translations.personalizationSettings!.minRuleRequiredMessage}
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
        </Container>
    );
};

export default SingleGroupTabContent;
