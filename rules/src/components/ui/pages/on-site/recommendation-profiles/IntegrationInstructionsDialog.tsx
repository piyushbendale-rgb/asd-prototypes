import React from 'react';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { RootState, useTranslation, useAppSelector, useAppDispatch } from '@/store';
import { Dialog } from '@/components/ui/pages/on-site/recommendation-profiles/styles/IntegrationInstructionsDialog.style';
import IntegrationInstructionsForm from '@/components/ui/pages/on-site/recommendation-profiles/IntegrationInstructionsForm';
import { setIntegrationInstructionsAction, resetIntegrationInstructionsAction } from '@/store/site-recommendation-editor/action';

const IntegrationInstructionsDialog: React.FC<{}> = () => {
    const dispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { editorHeaderValues } = useAppSelector((state: RootState) => state.siteRecommendationEditorState);
    const { currentRecommendation } = useAppSelector((state: RootState) => state.siteRecommendationProfilesState);
    const { showInstructionsDialog } = useAppSelector((state: RootState) => state.siteRecommendationEditorState.integrationInstructions);

    return (
        <>
            <Button
                variant='outlined'
                disabled={!currentRecommendation?.tag}
                onClick={() => dispatch(setIntegrationInstructionsAction({ showInstructionsDialog: true }))}
                data-automationtestid='form-showintegrationinstructions'
                sx={{ marginRight: 'auto' }}
            >
                {translations.recommendationProfiles!.formShowIntegrationButtonLabel}
            </Button>

            <Dialog
                open={showInstructionsDialog}
                title={editorHeaderValues?.recType
                    ? `${translations.recommendationProfiles!.integrationInstructionsDialogTitle} - ${translations.recommendationProfiles![`recTypes-${editorHeaderValues.recType}`]}`
                    : translations.recommendationProfiles!.integrationInstructionsDialogTitle
                }
                onClose={() => dispatch(resetIntegrationInstructionsAction())}
            >
                <IntegrationInstructionsForm />
            </Dialog>
        </>
    );
};

export default IntegrationInstructionsDialog;
