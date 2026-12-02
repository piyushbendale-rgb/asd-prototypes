import React, { useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { RootState, useAppSelector, useTranslation } from '@/store';
import EndExperimentDialog from '@/components/ui/pages/visual-merchandising/campaign-editor/EndExperimentDialog';
import { Button } from '@/components/ui/pages/visual-merchandising/campaign-editor/styles/EndExperimentButton.style';

const EndExperimentButton: React.FC<{}> = () => {
    const { experimentLiveState, experimentOperationState } = useAppSelector((state: RootState) => state.campaignEditorState);
    const [endExperimentDialogOpen, setEndExperimentDialogOpen] = useState(false);
    const { translations } = useTranslation();

    return (
        <div>
            {
                experimentLiveState === 'LIVE'
                && <>
                    <Button
                        type="submit"
                        variant="contained"
                        startIcon={<Icons.StopCircleOutlined />}
                        onClick={() => setEndExperimentDialogOpen(true)}
                        disabled={experimentOperationState === 'TERMINATE'}
                    >
                        {translations.campaignEditor!.campaignEndExperimentText}
                    </Button>
                    <EndExperimentDialog
                        open={endExperimentDialogOpen}
                        setOpen={setEndExperimentDialogOpen}
                    />
                </>
            }
        </div>
    );
};

export default EndExperimentButton;
