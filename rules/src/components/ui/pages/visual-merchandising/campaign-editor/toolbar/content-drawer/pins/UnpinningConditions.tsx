import React from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import NoData from '@/components/ui/common/no-data-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import Rules from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/pins/Rules';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction } from '@/store/campaign-editor/action';
import { MAX_UNPINNING_RULES } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/pins/constants';
import { NoteBox, Container, Section, SectionContent, Or } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/pins/styles/UnpinningConditions.style';

const UnpinningConditions: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();

    const {
        childCampaignEditorFormState,
        currentCampaignIndex,
        experimentLiveState,
        parentCampaignEditorState,
        tabValidationState,
        uiLockState
    } = useAppSelector((state: RootState) => state.campaignEditorState);

    const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
    const activeTabValidation = experimentLiveState !== 'EMPTY'
        ? tabValidationState.childCampaigns[currentCampaignIndex]
        : tabValidationState.parentCampaign;
    const initialUnpinningRulesData = {
        field: '',
        operator: '=',
        operand: []
    };

    return (

        <Section>
            <SectionContent>
                {
                    activeTabValidation?.[CampaignEditorSettingsTypes.PINS]
                    && experimentLiveState === 'EMPTY'
                    && parentCampaignEditorState?.unpinningRules.some(
                        rule => rule.field === '' || !rule.operand.length
                    )
                    && (
                        <NoteBox isError>
                            <Typography>
                                {translations.campaignEditor!.invalidPinsNote}
                            </Typography>
                        </NoteBox>
                    )
                }
                <Box sx={{ my: '8px' }}>
                    <NoData text={translations.campaignEditor!.unpinningRulesBannerMessage} />
                </Box>
                {currentCampaign?.unpinningRules?.length > 0 ?
                    <Container>
                        {currentCampaign?.unpinningRules?.map((rule, index) =>
                            <>
                                {
                                    index > 0 &&
                                    <Or>
                                        {translations.campaignEditor!.createFormOrText}
                                    </Or>
                                }
                                <Rules
                                    key={`${rule.field}-${rule.operator}-${rule.operand?.join('|')}`}
                                    rule={rule}
                                    index={index}
                                />

                            </>
                        )
                        }</Container>
                    : <NoData text={translations.campaignEditor!.unpinningRulesConditionTitle} />
                }

                {currentCampaign?.unpinningRules.length < MAX_UNPINNING_RULES && (
                    <Button
                        size='small'
                        variant='outlined'
                        disabled={uiLockState[CampaignEditorSettingsTypes.PINS]}
                        startIcon={<Icons.Add />}
                        onClick={() => {
                            if (experimentLiveState !== 'EMPTY') {
                                appDispatch(setChildCampaignEditorFormAction('UNPIN_RULES', {
                                    unpinningRules: [
                                        ...childCampaignEditorFormState[currentCampaignIndex]?.unpinningRules,
                                        initialUnpinningRulesData
                                    ]
                                }));
                            } else {
                                appDispatch(setParentCampaignEditorFormStateAction('UNPIN_RULES', {
                                    unpinningRules: [
                                        ...parentCampaignEditorState?.unpinningRules,
                                        initialUnpinningRulesData
                                    ]
                                }));
                            }
                        }}
                    >
                        {translations.campaignEditor!.unpinningRulesAddButtonLabel}
                    </Button>
                )}
            </SectionContent>
        </Section>
    );
};

export default UnpinningConditions;
