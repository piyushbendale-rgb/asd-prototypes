import React from 'react';
import isEqual from 'lodash/isEqual';
import Link from '@/components/ui/common/link/Index';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import { getMultipleFieldStatsAction } from '@/store/fields/action';
import ActionButton from '@/components/ui/common/action-button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction, setTabValidationStateAction } from '@/store/campaign-editor/action';
import { NoteBox, Container, Reset } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/styles/ToolbarContent.style';

const ResetToGlobal: React.FC = () => {
    const { translations } = useTranslation();
    const {
        childCampaignEditorFormState,
        currentCampaignIndex,
        experimentLiveState,
        parentCampaignEditorState,
    } = useAppSelector((state: RootState) => state.campaignEditorState);
    const { firstGlobalCampaign } = useAppSelector((state: RootState) => state.campaignsState);
    const campaignsMap = useSyncExternalWindowStore('campaignsMap');
    const { fieldStats } = useFields();

    const currentCampaign = experimentLiveState !== 'EMPTY'
        ? childCampaignEditorFormState[currentCampaignIndex]
        : parentCampaignEditorState;

    const appDispatch = useAppDispatch();

    const handleResetToGlobal = () => {
        const actionPayload = { boosts: campaignsMap?.[firstGlobalCampaign ?? 0]?.boosts ?? [] };

        if (experimentLiveState !== 'EMPTY') {
            appDispatch(setChildCampaignEditorFormAction('BOOSTS', actionPayload, true));
        } else {
            appDispatch(setParentCampaignEditorFormStateAction('BOOSTS', actionPayload, true));
        }

        appDispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.BOOSTS, false));

        const fields = campaignsMap?.[firstGlobalCampaign ?? 0]?.boosts?.map((boost: any) => boost.field) ?? [];
        const missingFields = fields.filter((field: number) => !fieldStats[field]);
        appDispatch(getMultipleFieldStatsAction(missingFields));
    };

    return (
        <>
            {
                campaignsMap?.[firstGlobalCampaign ?? 0]?.boosts
                && parentCampaignEditorState.triggerType !== CampaignTriggerType.GLOBAL
                && (
                    <Container>
                        {
                            currentCampaign.boosts.length > 0 &&
                            isEqual(currentCampaign.boosts, campaignsMap?.[firstGlobalCampaign ?? 0]?.boosts)
                            && (
                                <NoteBox>
                                    <Typography>
                                        <ReplaceStringKeyword
                                            inputText={translations.campaignEditor!.boostNote}
                                            searchText="__globalCampaignLink__"
                                        >
                                            <Link
                                                href={`/visual-merchandising/campaigns?edit=${campaignsMap?.[firstGlobalCampaign ?? 0]?.id}`}
                                                target="_blank"
                                            >
                                                {translations.campaignEditor!.boostNoteLinkText}
                                            </Link>
                                        </ReplaceStringKeyword>
                                    </Typography>
                                </NoteBox>
                            )
                        }
                    </Container>
                )}
            {
                campaignsMap?.[firstGlobalCampaign ?? 0]?.boosts
                && campaignsMap?.[firstGlobalCampaign ?? 0]?.boosts?.length > 0
                && parentCampaignEditorState.triggerType !== CampaignTriggerType.GLOBAL
                && !isEqual(currentCampaign.boosts, campaignsMap?.[firstGlobalCampaign ?? 0]?.boosts ?? [])
                && (
                    <Reset>
                        <ActionButton
                            onClick={handleResetToGlobal}
                        >
                            {translations.campaignEditor!.boostsResetToGlobalLabel}
                        </ActionButton>
                    </Reset>
                )}
        </>
    );
};

export default ResetToGlobal;
