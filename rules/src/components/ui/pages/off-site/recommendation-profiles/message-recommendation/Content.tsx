import React from 'react';
import { emitEvent } from '@/hooks/useEventBus';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import FeaturePermissionName from '@/enums/feature-permission-name';
import Button from '@/components/ui/common/elements/input/Button/Index';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { resetEmailRecommendationEditorStateAction } from '@/store/email-recommendation-editor/action';
import { RootState, useAppDispatch, useAppSelector, useFeaturePermissions, useTranslation } from '@/store';
import EmptyList from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/EmptyList';
import { setFormAction, setTestPreviewHtmlDialogOpenAction } from '@/store/email-recommendation-profiles/action';
import PageTitleHeader from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/PageTitleHeader';
import { PageButtonContainer, TableTitle } from '@/components/ui/pages/off-site/recommendation-profiles/styles/PageContent.style';
import MessageRecommendationForm from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import MarketingDisableFeaturePage from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MarketingDisableFeaturePage';
import ProfileTypeSelectDialog from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/profile-type-select-dialog/Index';
import MessagingRecommendationsList from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessagingRecommendationsList';
import { Dialog, InfoBanner, MarketingContainer, LayoutPreviewButton } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/styles/Content.style';

const MessagingRecommendationTabContent: React.FC<{}> = () => {
    const {
        profileEditorFormState,
        productCardTags,
        recommendations
    } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);
    const { editorHeaderValues } = useAppSelector((state: RootState) => state.emailRecommendationEditorState);
    const { featurePermissions } = useFeaturePermissions();
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();

    const openCreateForm = () => appDispatch(setFormAction({ type: 'OPEN_SELECT_FORM' }));

    const handleCloseForm = () => {
        if (profileEditorFormState.edited) {
            appDispatch(setFormAction({ type: 'OPEN_PROFILE_EDITOR_FORM_DISCARD_DIALOG' }));
        } else {
            appDispatch(setFormAction({ type: 'CLOSE_PROFILE_EDITOR_FORM' }));
        }
    };

    return (
        <PageContentLayout>
            <Box sx={{ width: '100%' }}>
                {!featurePermissions[FeaturePermissionName.EMAIL_RECOMMENDATIONS]
                    ? (
                        <MarketingContainer>
                            <MarketingDisableFeaturePage />
                        </MarketingContainer>
                    ) : productCardTags?.length === 0 ? (
                        <InfoBanner>{translations.marketingAutomation!.noProductCardsMessage}</InfoBanner>
                    ) : (
                        <>
                            <PageButtonContainer>
                                <TableTitle sx={{ p: 0 }}>
                                    {translations.marketingAutomation!.tableTitle}
                                </TableTitle>
                                <Button
                                    variant="contained"
                                    startIcon={<Icons.Add />}
                                    onClick={openCreateForm}
                                    data-automationtestid="addbutton"
                                >
                                    {translations.marketingAutomation!.addNewProfileButtonLabel}
                                </Button>
                            </PageButtonContainer>
                            <Box data-automationtestid="list">
                                {recommendations.length > 0
                                    ? (
                                        <MessagingRecommendationsList />
                                    ) : (
                                        <EmptyList />
                                    )
                                }
                            </Box>
                            <Dialog
                                open={profileEditorFormState.open}
                                titleContent={profileEditorFormState.open && <PageTitleHeader />}
                                title={editorHeaderValues?.label
                                    || (profileEditorFormState.mode === 'create'
                                        ? translations.marketingAutomation!.createFormCreateTitle
                                        : translations.marketingAutomation!.createFormEditTitle
                                    )
                                }
                                topRightActions={
                                    <LayoutPreviewButton
                                        variant='text'
                                        data-automationtestid='preview-button'
                                        startIcon={<Icons.PreviewOutlined />}
                                        onClick={() => appDispatch(setTestPreviewHtmlDialogOpenAction(true))}
                                    >
                                        {translations.marketingAutomation!.testPreviewButtonLabel}
                                    </LayoutPreviewButton>
                                }
                                onClose={handleCloseForm}
                                TransitionProps={{
                                    onExited: () => {
                                        if (!profileEditorFormState.edited) {
                                            emitEvent('URL_QUERY_REMOVE', ['editid']);
                                            appDispatch(resetEmailRecommendationEditorStateAction());
                                        }
                                    }
                                }}
                            >
                                <MessageRecommendationForm />
                            </Dialog>
                        </>
                    )}
                <ProfileTypeSelectDialog />
            </Box>
        </PageContentLayout>
    );
};

export default MessagingRecommendationTabContent;
