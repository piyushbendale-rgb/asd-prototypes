import React, { useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Button from '@/components/ui/common/elements/input/Button/Index';
import DeleteCampaignDialog from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/DeleteCampaignDialog';

const CampaignDelete: React.FC<{}> = () => {
    const { parentCampaignEditorState, experimentLiveState } = useAppSelector((state: RootState) => state.campaignEditorState);
    const { translations } = useTranslation();
    const [openDialog, setOpenDialog] = useState(false);

    return (
        <>
            <Button
                variant='text'
                onClick={() => setOpenDialog(true)}
                disabled={!parentCampaignEditorState.id || experimentLiveState !== 'EMPTY'}
                startIcon={<Icons.DeleteOutline />}
            >
                {translations.campaignEditor!.campaignDeleteButtonLabel}
            </Button>
            <DeleteCampaignDialog
                openDialog={openDialog}
                setOpenDialog={setOpenDialog}
                campaignId={parentCampaignEditorState?.id ?? 0}
            />
        </>
    );
};

export default CampaignDelete;

