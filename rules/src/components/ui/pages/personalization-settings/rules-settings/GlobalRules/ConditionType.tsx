import React, { useEffect } from 'react';
import { getIn, useFormikContext } from 'formik';
import { useAppDispatch, useTranslation } from '@/store';
import Box from '@/components/ui/common/elements/layout/Box';
import { AdvancedRule } from '@/models/PersonalizationSettings';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import { BoostRule } from '@/models/PersonalizationSettingsBoostRules';
import { InactiveRule } from '@/models/PersonalizationSettingsGlobalExclusions';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import { getMatchingProductsAction } from '@/store/personalization-settings-product-list/action';
import BasicRule from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BasicRule';
import RuleRenderer from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/RuleRenderer';
import MatchingProductsInfo from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/MatchingProductsInfo';
import { Heading, TabBox, Tabs } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/styles/ConditionType.style';

const ConditionType: React.FC<
    {
        activeTabIndex: number,
        onTabChange: (_value: any) => void;
        path?: string;
        currentSelectedRuleName: string;
        editingRule: string;
        onEditingRuleChange: (_ruleId: string) => void;
        onShowEditorOpenErrorChange: (_show: boolean) => void;
    }
> = (
    {
        activeTabIndex,
        onTabChange,
        path = 'rule',
        currentSelectedRuleName,
        editingRule,
        onEditingRuleChange,
        onShowEditorOpenErrorChange
    }
) => {
        const { translations } = useTranslation();
        const { values } = useFormikContext<BoostRule | InactiveRule>();
        const appDispatch = useAppDispatch();

        const fieldPath = path ? `${path}.field` : 'field';
        const operandPath = path ? `${path}.operand` : 'operand';
        const operatorPath = path ? `${path}.operator` : 'operator';
        const setsPath = path ? `${path}.sets` : 'sets';
        const setTypePath = path ? `${path}.setType` : 'setType';
        const field = getIn(values, fieldPath);
        const operator = getIn(values, operatorPath);
        const operand = getIn(values, operandPath);
        const sets = getIn(values, setsPath);
        const setType = getIn(values, setTypePath);
        useEffect(() => {
            appDispatch(getMatchingProductsAction(((values as BoostRule).rule ?? values) as AdvancedRule));
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [field, operand, operator, JSON.stringify(sets), setType]);

        return (
            <>
                <Box>
                    <Heading>{translations.personalizationSettings!.globalRulesRuleConditionTypeTitle}</Heading>
                    <Tabs
                        value={activeTabIndex}
                        onChange={(_e, newValue) => {
                            onTabChange(newValue);
                        }}
                    >
                        <Tab label={translations.personalizationSettings!.globalRulesBasicRuleTabTitle} />
                        <Tab label={translations.personalizationSettings!.globalRulesAdvancedRuleTabTitle} />
                    </Tabs>
                    <TabPanel value={activeTabIndex} index={0}>
                        <BasicRule path={path} currentSelectedRuleName={currentSelectedRuleName} />
                    </TabPanel>
                    <TabPanel value={activeTabIndex} index={1}>
                        <TabBox>
                            <RuleRenderer
                                currentSelectedRuleName={currentSelectedRuleName}
                                index={-1}
                                path={path}
                                parentPath=""
                                editingRule={editingRule}
                                onEditingRuleChange={onEditingRuleChange}
                                onShowEditorOpenErrorChange={onShowEditorOpenErrorChange}
                            />
                        </TabBox>
                    </TabPanel>
                </Box>
                {!editingRule && <MatchingProductsInfo activeTabIndex={activeTabIndex} />}
            </>
        );
    };

export default ConditionType;
