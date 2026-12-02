import theme from '@/components/theme';
import React, { useState } from 'react';
import { Campaign } from '@/models/Campaign';
import { MenuItem, TextField } from '@mui/material';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import NoData from '@/components/ui/common/no-data-box/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { sortFieldStatsValues } from '@/store/campaign-editor/helper-action';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { getUnpinningRulesProductsAction } from '@/store/campaign-search-products/action';
import { getFieldStatsAction, toggleIsFieldsStateLoadingAction } from '@/store/fields/action';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import { UnpinningRulesConditions } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/pins//constants';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction, setTabValidationStateAction } from '@/store/campaign-editor/action';
import { Title, NoDataConatiner, ChipContainer, ChipWrapper, Chip, RulesContainer } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/pins/styles/Rules.style';

const Rules: React.FC<
    {
        rule: Campaign['unpinningRules'][0];
        index: number;
    }
> = (
    {
        rule,
        index,
    }
) => {

        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { fieldMapByKeyName, fieldMapByKeyId, fields, fieldStats, isFieldsStateLoading } = useFields();
        const { experimentLiveState, currentCampaignIndex, childCampaignEditorFormState, parentCampaignEditorState } = useAppSelector((state: RootState) => state.campaignEditorState);
        const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;

        const [operandInput, setOperandInput] = useState(rule.operand?.toString() ?? '');

        const handleUpdateRule = async (action: string, value?: any) => {
            let unpinningRules = [...currentCampaign.unpinningRules], currentRule = { ...rule };

            switch (action) {
                case 'field':
                    currentRule = {
                        ...currentRule,
                        field: value,
                        operand: [],
                        operator: '='
                    };
                    unpinningRules[index] = currentRule;
                    if (!fieldStats[value]) {
                        appDispatch(toggleIsFieldsStateLoadingAction(true));
                        appDispatch(getFieldStatsAction(value));
                    }
                    setOperandInput('');
                    break;
                case 'operator':
                    currentRule = {
                        ...currentRule,
                        operator: value,
                        operand: []
                    };
                    unpinningRules[index] = currentRule;
                    setOperandInput('');
                    break;
                case 'operand':
                    const updatedOperands = value.map((operand: { label: string; id: number }) => operand.label);
                    currentRule = {
                        ...currentRule,
                        operand: updatedOperands
                    };
                    unpinningRules[index] = currentRule;
                    break;
                case 'operand_text':
                    currentRule = {
                        ...currentRule,
                        operand: value
                    };
                    unpinningRules[index] = currentRule;
                    break;
                case 'remove':
                    unpinningRules = unpinningRules.filter((_, i) => i !== index);
                    break;
            }

            const hasInvalidRules = unpinningRules?.some(
                rule => rule.field === '' || !rule.operand.length
            ) || false;

            if (!hasInvalidRules) {
                appDispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.PINS, false));
            }

            appDispatch(getUnpinningRulesProductsAction(currentCampaign.addedProducts, unpinningRules));

            if (experimentLiveState !== 'EMPTY') {
                await appDispatch(setChildCampaignEditorFormAction('UNPIN_RULES', { unpinningRules }, !hasInvalidRules));
            } else {
                await appDispatch(setParentCampaignEditorFormStateAction('UNPIN_RULES', { unpinningRules }, !hasInvalidRules));
            }
        };

        return (
            <RulesContainer>
                <Title>
                    <Typography>{translations.campaignEditor!.unpinningRulesConditionTitle}</Typography>
                    <IconButton
                        icon='RemoveCircleOutline'
                        sx={{ svg: { fill: theme.palette.red.dark2 } }}
                        onClick={() => handleUpdateRule('remove')} />
                </Title>
                <Box sx={{ my: 0.5, display: 'flex', alignItems: 'flex-start', gap: '4px' }}>
                    <Autocomplete
                        sx={{ flex: 1 }}
                        disableClearable
                        options={fields.map((fieldId: number) =>
                        ({
                            label: fieldMapByKeyId[fieldId].name,
                            id: fieldMapByKeyId[fieldId].name
                        }))}
                        value={{
                            id: rule.field,
                            label: rule.field
                        }}
                        onChange={async (_, value: any) => {
                            if (value) handleUpdateRule('field', value.id);
                        }}
                        isOptionEqualToValue={(option, value) => option.id === value.id}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                size='small'
                                fullWidth
                                name='id'
                                variant='outlined'
                                inputProps={{
                                    ...params.inputProps,
                                    'data-1p-ignore': true,
                                }}
                                placeholder={translations.campaignEditor!.unpinningRulesSelectFieldLabel}
                                data-automationtestid='form-field-textfield'
                            />
                        )}
                    />

                    <StandardSelect
                        sx={{ width: '120px' }}
                        size='small'
                        displayEmpty
                        value={rule.operator}
                        onChange={(event) => handleUpdateRule('operator', event.target.value)}
                    >
                        {Object.entries(UnpinningRulesConditions)
                            .filter(([operator]) => {
                                if (['<', '>'].includes(operator))
                                    return ['integer', 'float'].includes(fieldMapByKeyId[fieldMapByKeyName?.[rule.field]]?.type);

                                return true;
                            })
                            .map(([operator, option]) => (
                                <MenuItem key={operator} value={operator}>
                                    {translations.campaignEditor![`unpinningRules-operator-${option}`]}
                                </MenuItem>
                            ))
                        }
                    </StandardSelect>
                </Box>
                <Box sx={{ my: 0.5 }}>
                    {
                        ['>', '<'].includes(rule.operator) ? (
                            <TextField
                                fullWidth
                                size='small'
                                variant='outlined'
                                value={operandInput}
                                placeholder={translations.campaignEditor!.unpinningRulesFieldValueLabel}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    const isFloatField = fieldMapByKeyId[fieldMapByKeyName[rule.field]]?.type === 'float';

                                    const regex = isFloatField ? /^\d*\.?\d*$/ : /^\d*$/;
                                    if (regex.test(val)) {
                                        setOperandInput(val);
                                    }
                                }}
                                onBlur={() => {
                                    setOperandInput(operandInput);
                                    handleUpdateRule('operand_text', operandInput === '' ? [] : [Number(operandInput)]);
                                }}
                            />
                        )
                            :
                            (isFieldsStateLoading ?
                                <NoDataConatiner>
                                    <NoData
                                        text={translations.campaignEditor!.unpinningRulesFieldValuesLoadingLabel}
                                    />
                                </NoDataConatiner>
                                :
                                <>
                                    {fieldStats[rule.field]?.length === 0 ?
                                        (
                                            <NoDataConatiner>
                                                <NoData
                                                    text={translations.campaignEditor!.unpinningRulesNoFieldValuesLabel}
                                                />
                                            </NoDataConatiner>
                                        ) : (
                                            <ChipContainer>
                                                <Autocomplete
                                                    multiple
                                                    limitTags={1}
                                                    size='small'
                                                    disableClearable
                                                    value={
                                                        rule.operand?.map((operandValue: string, index: number) => ({
                                                            label: operandValue,
                                                            id: index,
                                                        })) || []
                                                    }
                                                    options={
                                                        fieldStats[rule.field]?.slice().sort((a, b) => sortFieldStatsValues(a.value, b.value)).map(({ value }, index) => ({
                                                            label: value,
                                                            id: index,
                                                        })) || []
                                                    }
                                                    isOptionEqualToValue={(option, value) => option.label === value.label}
                                                    onChange={(_event, newValue) => handleUpdateRule('operand', newValue)}
                                                    renderTags={() => null}
                                                    renderInput={(params) => (
                                                        <TextField
                                                            {...params}
                                                            placeholder={translations.campaignEditor!.unpinningRulesFieldValueLabel}
                                                            variant='outlined'
                                                            fullWidth
                                                        />
                                                    )}
                                                />
                                                <ChipWrapper>
                                                    {rule.operand?.map((operandValue: string, index: number) => (
                                                        <Chip
                                                            key={index}
                                                            label={operandValue}
                                                            onDelete={() => {
                                                                const updated = rule.operand.filter((_: any, i: number) => i !== index);
                                                                handleUpdateRule('operand', updated.map((val: string) => ({ label: val, id: val })));
                                                            }}
                                                            deleteIcon={<Icons.Close />}
                                                            size='small'
                                                        />
                                                    ))}
                                                </ChipWrapper>
                                            </ChipContainer>
                                        )
                                    }
                                </>
                            )}
                </Box>
            </RulesContainer>
        );
    };

export default Rules;
