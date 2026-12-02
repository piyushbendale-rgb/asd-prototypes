import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import ActionButton from '@/components/ui/common/action-button/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { setCampaignChooseWinnerDialogAction } from '@/store/campaign-editor/experiment-action';
import { Note } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/menu-bar/styles/ExperimentNote.style';
import { WrapperLink } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/menu-bar/styles/ChooseWinnerForm.style';

const ExperimentNote: React.FC = () => {
    const { currentCampaignIndex, experimentLiveState, currentExperiment } = useAppSelector((state: RootState) => state.campaignEditorState);
    const { translations } = useTranslation();
    const isControl = currentCampaignIndex === 0;
    const appDispatch = useAppDispatch();

    const getNoteContent = () => {
        if (isControl && (['UNSAVED', 'PARTIAL', 'DRAFT'].includes(experimentLiveState))) {
            return {
                icon: <Icons.LockOutlined />,
                text: translations.campaignEditor!.experimentNoteControl
            };
        }

        switch (experimentLiveState) {
            case 'UNSAVED':
            case 'PARTIAL':
            case 'DRAFT':
                return {
                    icon: <Icons.EditOutlined />,
                    text: translations.campaignEditor!.experimentNoteVariationEdit
                        .replaceAll('__variation_name__', currentExperiment?.variations[currentCampaignIndex].name || ''),
                };
            case 'LIVE':
                return {
                    icon: <Icons.PlayCircleOutlineOutlined />,
                    text: translations.campaignEditor!.experimentNoteLive,
                    linkText: translations.campaignEditor!.experimentNoteLiveLink
                };
            case 'EXPIRED':
                return {
                    icon: <Icons.CelebrationOutlined />,
                    text: translations.campaignEditor!.experimentNoteExpired,
                    linkText: translations.campaignEditor!.experimentNoteExpiredLink
                };
            default:
                return null;
        }
    };

    const content = getNoteContent();
    if (!content) return null;

    return (
        <>
            <Note>
                {content.icon}
                <ReplaceStringKeyword
                    inputText={content.text}
                    searchText={'__experiment_link__'}
                >
                    {experimentLiveState !== 'EXPIRED'
                        ?
                        <Link
                            href={`/merchandising-reports/experiments?id=${currentExperiment?.id}`}
                            target="_blank"
                        >
                            {content.linkText}
                        </Link>
                        : <WrapperLink>
                            <ActionButton
                                onClick={() => appDispatch(setCampaignChooseWinnerDialogAction({ type: 'OPEN_DIALOG' }))}
                            >
                                {content.linkText}
                            </ActionButton>
                        </WrapperLink>
                    }
                </ReplaceStringKeyword>
            </Note>
        </>
    );
};

export default ExperimentNote;
