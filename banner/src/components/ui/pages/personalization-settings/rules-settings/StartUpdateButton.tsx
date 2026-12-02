import React, { useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { restartStatusUpdateAction, startStatusUpdateAction } from '@/store/boost-admin/action';

const StartUpdateButton: React.FC<{}> = () => {
    const [manualUpdateDialogOpen, setManualUpdateDialogOpen] = useState<boolean>(false);
    const { generatorStatusValues, status: { systemStatus } } = useAppSelector((state: RootState) => state.boostAdminState);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const handleManualUpdate = () => {
        if (systemStatus?.status === generatorStatusValues.UPDATES_PAUSED) {
            appDispatch(restartStatusUpdateAction());
        } else {
            appDispatch(startStatusUpdateAction());
        }
        setManualUpdateDialogOpen(false);
    };

    return (
        <>
            <Button
                variant='contained'
                startIcon={systemStatus?.status === generatorStatusValues.UPDATES_PAUSED ? <Icons.Refresh /> : null}
                onClick={() => setManualUpdateDialogOpen(true)}
            >
                {systemStatus?.status === generatorStatusValues.UPDATES_PAUSED
                    ? translations.personalizationSettings!.restartUpdateButtonLabel
                    : translations.personalizationSettings!.updateButtonLabel
                }
            </Button>
            <AlertDialog
                loading={false}
                openDialog={manualUpdateDialogOpen}
                handleClose={(() => setManualUpdateDialogOpen(false))}
                handleAction={handleManualUpdate}
                title={translations.personalizationSettings!.manualUpdateSettingsDialogConfirmationTitle}
                disagreeText={translations.personalizationSettings!.manualUpdateSettingsDialogConfirmationDisagreeText}
                agreeText={
                    systemStatus?.status === generatorStatusValues.UPDATES_PAUSED
                        ? translations.personalizationSettings!.manualUpdateSettingsDialogConfirmationAgreeTextForRestart
                        : translations.personalizationSettings!.manualUpdateSettingsDialogConfirmationAgreeTextForStart
                }
                confirmationText={translations.personalizationSettings!.manualUpdateSettingsDialogConfirmationText}
            />
        </>
    );
};

export default StartUpdateButton;
