import theme from '@/components/theme';
import { InputAdornment } from '@mui/material';
import Icons from '@/components/ui/common/elements/Icons';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import NoData from '@/components/ui/common/no-data-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { getCampaignConflictsAction, setParentCampaignEditorFormStateAction } from '@/store/campaign-editor/action';
import { Action } from '@//components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/ToolbarContent';
import ErrorConflict from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/ErrorConflict';
import { Container, SectionSubtitle, SectionTitle, Note, ButtonContainer } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/styles/TagSection.style';

const TagSection: React.FC<
    {
        handleOpenDialog: React.Dispatch<Action>,
        visibleTabs?: string[]
    }
> = (
    {
        handleOpenDialog,
        visibleTabs
    }
) => {
        const { parentCampaignEditorState, uiLockState, campaignConflicts } = useAppSelector((state: RootState) => state.campaignEditorState);
        const tags = parentCampaignEditorState?.triggers[0]?.data.tags[0]?.tag || '';
        const cleanedTags = (parentCampaignEditorState?.triggerType !== CampaignTriggerType.LANDING)
            ? tags.split('/')[1]
            : tags;
        const { translations } = useTranslation();
        const appDispatch = useAppDispatch();

        const handleRemoveTrigger = () => {
            const updatedTriggers = parentCampaignEditorState.triggers.map((trigger, i) => {
                if (i !== 0) return trigger;
                return {
                    ...trigger,
                    data: {
                        ...trigger.data,
                        tags: []
                    }
                };
            });

            appDispatch(setParentCampaignEditorFormStateAction('CONTEXT', { triggers: updatedTriggers }, true));
            appDispatch(getCampaignConflictsAction());
        };


        const matchedConflict = campaignConflicts?.conflictErrors?.find((currentConflict) => {
            const conflictTags = currentConflict.triggerValue.tags;
            const parentTag = tags;

            return conflictTags.some(conflictTag =>
                parentTag === conflictTag.tag
            );
        });

        const isConflict = !!matchedConflict;

        return (
            <Container>
                {
                    parentCampaignEditorState?.triggerType !== CampaignTriggerType.LANDING
                    && <>
                        <SectionTitle>{translations.campaignEditor!.contextPageSegmentTitle}</SectionTitle>
                        <SectionSubtitle>{translations.campaignEditor!.contextPageSegmentSubTitle}</SectionSubtitle>
                    </>
                }
                {
                    tags.length === 0
                    && <NoData text={visibleTabs?.includes('SEGMENT')
                        ? translations.campaignEditor!.contextPageSegmentTagNoDataText
                        : translations.campaignEditor!.contextPageLandingPageNoDataText} />
                }

                {
                    tags.length > 0
                    && (
                        isConflict ? (
                            <ErrorConflict
                                conflictData={cleanedTags}
                                onEdit={() => handleOpenDialog({ type: 'OPEN_TAG_DIALOG' })}
                                onRemove={() => handleRemoveTrigger()}
                                campaignId={matchedConflict.existingCampaignID}
                                campaignName={matchedConflict.existingCampaignName}
                                showRemove={
                                    parentCampaignEditorState?.triggerType !== CampaignTriggerType.LANDING
                                    && parentCampaignEditorState?.triggerType !== CampaignTriggerType.TAG
                                }
                            />
                        ) : (
                            <TextField
                                value={cleanedTags}
                                size="small"
                                placeholder={translations.campaignEditor!.contextPageSegmentTagNoDataText}
                                variant="outlined"
                                fullWidth
                                InputProps={{
                                    readOnly: true,
                                    endAdornment: (
                                        <InputAdornment
                                            position="end"
                                        >
                                            <Icons.EditOutlined onClick={() => handleOpenDialog({ type: 'OPEN_TAG_DIALOG' })} sx={{ width: '16px', mr: '10px', fill: theme.palette.primary.main }} />
                                            {
                                                parentCampaignEditorState?.triggerType !== CampaignTriggerType.LANDING
                                                && parentCampaignEditorState?.triggerType !== CampaignTriggerType.TAG
                                                && <Icons.RemoveCircleOutline onClick={() => handleRemoveTrigger()} sx={{ width: '16px', mr: '10px', fill: theme.palette.red.dark2 }} />
                                            }
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        )
                    )
                }
                <ButtonContainer>
                    {
                        tags.length === 0
                        && <Button
                            size='small'
                            disabled={tags.length > 0}
                            startIcon={<Icons.Add />}
                            variant='outlined'
                            tabIndex={uiLockState[CampaignEditorSettingsTypes.CONTEXT] ? -1 : 0}
                            onClick={() => handleOpenDialog({ type: 'OPEN_TAG_DIALOG' })}
                        >
                            {visibleTabs?.includes('SEGMENT')
                                ? translations.campaignEditor!.contextPageAddTagText
                                : translations.campaignEditor!.conextApplyToAnotherPageButtonLabel
                            }
                        </Button>
                    }
                </ButtonContainer>

                {
                    parentCampaignEditorState?.triggerType === CampaignTriggerType.LANDING
                    && <Note>
                        <Typography>
                            {translations.campaignEditor!.contextPageTagNote}
                        </Typography>
                    </Note>
                }
            </Container >
        );
    };

export default TagSection;
