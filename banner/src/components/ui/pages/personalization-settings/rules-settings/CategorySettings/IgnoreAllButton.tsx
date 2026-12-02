import React, { useState } from 'react';
import { useTranslation } from '@/store';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { PersonalizationCategories } from '@/models/PersonalizationCategories';

const IgnoreAllButton: React.FC<
    {
        disabled: boolean;
        isSaving: boolean;
        categories: PersonalizationCategories[];
        updateSettings: (_ignoredCategories: string[]) => Promise<void>;
    }
> = (
    {
        disabled,
        isSaving,
        categories,
        updateSettings
    }
) => {
        const [openIgnoreAllDialog, setOpenIgnoreAllDialog] = useState<boolean>(false);
        const { translations } = useTranslation();

        const handleIgnoreAll = async () => {
            await updateSettings(categories.filter(c => !c.ignored).map(category => category.categoryId));
            setOpenIgnoreAllDialog(false);
        };

        const includedLength = categories.filter(c => !c.ignored).length;

        return (
            <>
                <Button variant="outlined" disabled={disabled} onClick={() => setOpenIgnoreAllDialog(true)}>
                    {translations.personalizationSettings!.categorySettingsIgnoreAllButtonLabel}
                </Button>
                {includedLength > 0
                    && <AlertDialog
                        loading={isSaving}
                        openDialog={openIgnoreAllDialog}
                        handleClose={(() => setOpenIgnoreAllDialog(false))}
                        handleAction={handleIgnoreAll}
                        title={translations.personalizationSettings!.categorySettingsIgnoreAllConfirmationTitle}
                        disagreeText={translations.personalizationSettings!.categorySettingsIgnoreAllDisagreeText}
                        agreeText={translations.personalizationSettings!.categorySettingsIgnoreAllAgreeText}
                        confirmationText={
                            translations.personalizationSettings!.categorySettingsIgnoreAllConfirmationText
                                .replace('__count_categories__',
                                    includedLength > 1
                                        ? `${includedLength.toString()} categories`
                                        : `${includedLength.toString()} category`)
                        }
                    />
                }
            </>
        );
    };

export default IgnoreAllButton;
