import React from 'react';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { RootState, useTranslation, useAppSelector, useAppDispatch } from '@/store';
import { Dialog } from '@/components/ui/pages/on-site/bundle-profiles/styles/IntegrationInstructionsDialog.style';
import IntegrationInstructionsForm from '@/components/ui/pages/on-site/bundle-profiles/IntegrationInstructionsForm';
import { setIntegrationInstructionsAction, resetIntegrationInstructionsAction } from '@/store/bundle-recommendation-editor/action';

const IntegrationInstructionsButton: React.FC<{}> = () => {
    const dispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { editorHeaderValues } = useAppSelector((state: RootState) => state.bundleRecommendationEditorState);
    const { currentRecommendation } = useAppSelector((state: RootState) => state.bundleRecommendationProfilesState);
    const { showInstructionsDialog } = useAppSelector((state: RootState) => state.bundleRecommendationEditorState.integrationInstructions);

    return (
        <>
            <Button
                variant='outlined'
                disabled={!currentRecommendation?.tag}
                onClick={() => dispatch(setIntegrationInstructionsAction({ showInstructionsDialog: true }))}
                data-automationtestid='form-showintegrationinstructions'
                sx={{ marginRight: 'auto' }}
            >
                {translations.bundleProfiles!.formShowIntegrationButtonLabel}
            </Button>

            <Dialog
                open={showInstructionsDialog}
                title={editorHeaderValues?.recType
                    ? `${translations.bundleProfiles!.integrationInstructionsDialogTitle} - ${translations.bundleProfiles![`recTypes-${editorHeaderValues.recType}`]}`
                    : translations.bundleProfiles!.integrationInstructionsDialogTitle
                }
                onClose={() => dispatch(resetIntegrationInstructionsAction())}
            >
                <IntegrationInstructionsForm />
            </Dialog>
        </>
    );
};

export default IntegrationInstructionsButton;
