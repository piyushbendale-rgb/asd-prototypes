import React from 'react';
import Editor from '@/components/ui/pages/visual-merchandising/campaign-editor/PageContent';
import FullScreenOverlay from '@/components/ui/pages/visual-merchandising/full-screen-overlay/Index';

const CampaignEditorDialog: React.FC = () => {
    return (
        <FullScreenOverlay>
            <Editor />
        </FullScreenOverlay>
    );
};

export default CampaignEditorDialog;
