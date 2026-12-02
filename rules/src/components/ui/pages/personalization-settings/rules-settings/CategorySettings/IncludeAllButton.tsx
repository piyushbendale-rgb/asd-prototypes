// PROTOTYPE: modified from management-console@01ecf895d — optional `variant` prop (default 'contained',
// the console's look) so Similarity Settings can show it outlined as in Figma 120:2672.
import React, { useState } from 'react';
import { useTranslation } from '@/store';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { PersonalizationCategories } from '@/models/PersonalizationCategories';

const IncludeAllButton: React.FC<
    {
        disabled: boolean;
        isSaving: boolean;
        categories: PersonalizationCategories[];
        updateSettings: (_ignoredCategories: string[]) => Promise<void>;
        variant?: 'contained' | 'outlined';
    }
> = (
    {
        disabled,
        isSaving,
        categories,
        updateSettings,
        variant = 'contained'
    }
) => {
        const [openIncludeAllDialog, setOpenIncludeAllDialog] = useState<boolean>(false);
        const { translations } = useTranslation();

        const handleIncludeAll = async () => {
            await updateSettings(categories.filter(c => c.ignored).map(c => c.categoryId));
            setOpenIncludeAllDialog(false);
        };

        const ignoredLength = categories.filter(c => c.ignored).length;

        return (
            <>
                <Button variant={variant} disabled={disabled} onClick={() => setOpenIncludeAllDialog(true)}>
                    {translations.personalizationSettings!.categorySettingsIncludeAllButtonLabel}
                </Button>
                {ignoredLength > 0
                    && <AlertDialog
                        loading={isSaving}
                        openDialog={openIncludeAllDialog}
                        handleClose={(() => setOpenIncludeAllDialog(false))}
                        handleAction={handleIncludeAll}
                        title={translations.personalizationSettings!.categorySettingsIncludeAllConfirmationTitle}
                        disagreeText={translations.personalizationSettings!.categorySettingsIncludeAllDisagreeText}
                        agreeText={translations.personalizationSettings!.categorySettingsIncludeAllAgreeText}
                        confirmationText={
                            translations.personalizationSettings!.categorySettingsIncludeAllConfirmationText
                                .replace('__count_categories__',
                                    ignoredLength > 1
                                        ? `${ignoredLength.toString()} categories`
                                        : `${ignoredLength.toString()} category`)
                        }
                    />
                }
            </>
        );
    };

export default IncludeAllButton;
