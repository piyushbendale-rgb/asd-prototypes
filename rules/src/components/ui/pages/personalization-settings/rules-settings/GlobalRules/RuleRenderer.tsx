import React from 'react';
import theme from '@/components/theme';
import cloneDeep from 'lodash/cloneDeep';
import { useTranslation } from '@/store';
import { getIn, useFormikContext } from 'formik';
import Box from '@/components/ui/common/elements/layout/Box';
import { AdvancedRule } from '@/models/PersonalizationSettings';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import AdvancedRuleComponent from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/AdvancedRule';
import { FlexContainer, RuleGroupContainer } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/styles/RuleRenderer.style';

const RuleRenderer: React.FC<
    {
        path: string;
        index: number;
        parentPath: string;
        currentSelectedRuleName: string;
        editingRule: string;
        onEditingRuleChange: (_ruleId: string) => void;
        onShowEditorOpenErrorChange: (_show: boolean) => void;
    }
> = (
    {
        path,
        index,
        parentPath,
        currentSelectedRuleName,
        editingRule,
        onEditingRuleChange,
        onShowEditorOpenErrorChange
    }
) => {
        const { translations } = useTranslation();
        const { setFieldValue, values } = useFormikContext();
        const setTypePath = path ? `${path}.setType` : 'setType';
        const setsPath = path ? `${path}.sets` : 'sets';
        const setType = getIn(values, setTypePath);
        const currentRule = getIn(values, path) as AdvancedRule;
        const advancedRule = currentRule;

        const includeProductsOptions = [
            { value: 'all', label: translations.personalizationSettings!.globalRulesAdvancedRuleIncludeAllOptionLabel },
            { value: 'any', label: translations.personalizationSettings!.globalRulesAdvancedRuleIncludeAnyOptionLabel },
            { value: 'none', label: translations.personalizationSettings!.globalRulesAdvancedRuleIncludeNoneOptionLabel }
        ];

        const addRuleToSet = () => {
            const newSet = [...advancedRule.sets, { ruleType: '', field: '', operator: '', operand: [] }];
            setFieldValue(setsPath, newSet);
            onEditingRuleChange(`${setsPath}[${newSet.length - 1}]`);
        };

        const addSubgroupToSet = () => {
            const newSet = [...advancedRule.sets, { ruleType: 'advanced', setType: 'all', sets: [] }];
            setFieldValue(setsPath, newSet);
        };

        const deleteSubgroupFromSet = () => {
            const currentSets = getIn(values, `${parentPath}`);
            const newSet = cloneDeep(currentSets);
            newSet.sets.splice(index, 1);
            if (parentPath) {
                setFieldValue(`${parentPath}`, newSet);
            } else {
                setFieldValue('sets', newSet.sets);
            }
        };
        const currentLevel = setsPath.split('sets').length - 1;

        return advancedRule.ruleType === 'advanced' ? (
            <RuleGroupContainer index={currentLevel}>
                <FlexContainer>
                    <Typography sx={{ fontSize: '14px' }}>{translations.personalizationSettings!.globalRulesAdvancedRuleIncludeAllAnyPrefixLabel}</Typography>
                    <StandardSelect
                        displayEmpty
                        size='small'
                        sx={{ background: '#fff' }}
                        name={setTypePath}
                        className='display_empty'
                        variant='outlined'
                        renderValue={(selected: any) => {
                            return includeProductsOptions.find((option) => option.value === selected)?.label || '';
                        }}
                        value={setType}
                        onChange={(event: any) => {
                            setFieldValue(setTypePath, event.target.value);
                        }}
                        title={setType}
                    >
                        {includeProductsOptions.map((option) => (
                            <MenuItem value={option.value} key={option.value}>
                                {option.label}
                            </MenuItem>
                        ))}
                    </StandardSelect>
                    <Typography sx={{ fontSize: '14px' }}>{translations.personalizationSettings!.globalRulesAdvancedRuleIncludeAllAnySuffixLabel}</Typography>
                </FlexContainer>
                {advancedRule.sets?.map((_setRule, ruleIndex) => {
                    return (
                        <RuleRenderer
                            key={ruleIndex}
                            index={ruleIndex}
                            path={`${setsPath}[${ruleIndex}]`}
                            parentPath={path}
                            currentSelectedRuleName={currentSelectedRuleName}
                            editingRule={editingRule}
                            onEditingRuleChange={onEditingRuleChange}
                            onShowEditorOpenErrorChange={onShowEditorOpenErrorChange}
                        />
                    );
                })}
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', gap: '8px' }}>
                        <Button disabled={!!editingRule} sx={{ fontWeight: 400, color: theme.palette.athos.custom03 }} variant="text" onClick={addRuleToSet}>
                            {translations.personalizationSettings!.globalRulesAdvancedRuleAddRuleButtonLabel}
                        </Button>
                        {currentLevel < 4 && <Button disabled={!!editingRule} sx={{ fontWeight: 400, color: theme.palette.athos.custom03 }} variant="text" onClick={addSubgroupToSet}>
                            {translations.personalizationSettings!.globalRulesAdvancedRuleAddSubgroupButtonLabel}
                        </Button>
                        }
                    </Box>
                    {(path !== '' && path !== 'rule') &&
                        <Button disabled={!!editingRule} sx={{ fontWeight: 400, color: theme.palette.error.main }} variant="text" onClick={deleteSubgroupFromSet}>
                            {translations.personalizationSettings!.globalRulesAdvancedRuleDeleteSubgroupButtonLabel}
                        </Button>
                    }
                </Box>
            </RuleGroupContainer>
        )
            : <AdvancedRuleComponent
                currentSelectedRuleName={currentSelectedRuleName}
                parentPath={parentPath}
                path={path}
                index={index}
                editingRule={editingRule}
                onEditingRuleChange={onEditingRuleChange}
                onShowEditorOpenErrorChange={onShowEditorOpenErrorChange}
            />;
    };

export default RuleRenderer;
