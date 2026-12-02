import React from 'react';
import theme from '@/components/theme';
import { capitalizeString } from '@/utils/string';
import { useFields, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { BasicRule } from '@/models/PersonalizationSettings';
import Typography from '@/components/ui/common/elements/layout/Typography';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { numericFieldOpeators, stringFieldOperators } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/constants';
import { ConditionLabelContainer } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/styles/FormatterConditionLabel.style';

const FormattedConditionLabel: React.FC<
    {
        handleRemoveCondition: () => void,
        rule: Omit<BasicRule, 'ruleType'>,
        editingRule: boolean;
    }
> = (
    {
        rule,
        handleRemoveCondition,
        editingRule
    }
) => {
        const { translations } = useTranslation();
        const { fieldMapByKeyId, fieldMapByKeyName } = useFields();

        if (!rule.field) return null;

        const fieldOperators = ['integer', 'float'].includes(fieldMapByKeyId[fieldMapByKeyName[rule.field]]?.type ?? '')
            ? { operators: numericFieldOpeators, suffix: '-numericOperator' }
            : { operators: stringFieldOperators, suffix: '-stringOperator' };

        return (
            <ConditionLabelContainer>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', fontSize: '12px' }}>
                    {capitalizeString(rule.field)}
                    <Typography component='span' sx={{ marginInline: '4px', fontSize: '12px' }}>
                        {translations.personalizationSettings![rule.operator + fieldOperators.suffix]}
                    </Typography>
                    {rule.operand.map((operand, index) =>
                    (
                        <Typography sx={{ fontSize: '12px' }} component="span" key={index}>
                            {operand.toString()}
                            {index < rule.operand.length - 1
                                && <Typography component='span' sx={{ fontSize: '12px', marginInline: '4px', color: theme.palette.athos.custom03 }}>OR</Typography>
                            }
                        </Typography>
                    ))
                    }
                </Box>
                <IconButton
                    disabled={editingRule}
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleRemoveCondition();
                    }}>
                    <Icons.Close fontSize='small' />
                </IconButton>
            </ConditionLabelContainer>
        );
    };

export default FormattedConditionLabel;
