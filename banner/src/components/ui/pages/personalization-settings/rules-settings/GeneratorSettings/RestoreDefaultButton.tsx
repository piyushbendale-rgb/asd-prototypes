import React, { useState } from 'react';
import { useTranslation } from '@/store';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { FormData, GeneratorSettingDefault } from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/GeneratorForm';

const RestoreDefaultButton: React.FC<
    {
        isSaving: boolean;
        handleSubmit: (_settings: FormData) => Promise<void>;
    }
> = (
    {
        isSaving,
        handleSubmit
    }
) => {
        const [openConfirmationDialog, setOpenConfirmationDialog] = useState<boolean>(false);
        const { translations } = useTranslation();

        const handleRestoreDefault = async () => {
            handleSubmit(GeneratorSettingDefault);
            setOpenConfirmationDialog(false);
        };

        return (
            <>
                <Button variant="outlined" onClick={() => setOpenConfirmationDialog(true)}>
                    {translations.personalizationSettings!.generatorSettingsRestoreDefaultButtonLabel}
                </Button>
                <AlertDialog
                    loading={isSaving}
                    openDialog={openConfirmationDialog}
                    handleClose={(() => setOpenConfirmationDialog(false))}
                    handleAction={handleRestoreDefault}
                    title={translations.personalizationSettings!.generatorSettingsRestoreDefaultConfirmationTitle}
                    disagreeText={translations.personalizationSettings!.generatorSettingsRestoreDefaultDisagreeText}
                    agreeText={translations.personalizationSettings!.generatorSettingsRestoreDefaultAgreeText}
                    confirmationText={translations.personalizationSettings!.generatorSettingsRestoreDefaultConfirmationText}
                />
            </>
        );
    };

export default RestoreDefaultButton;
