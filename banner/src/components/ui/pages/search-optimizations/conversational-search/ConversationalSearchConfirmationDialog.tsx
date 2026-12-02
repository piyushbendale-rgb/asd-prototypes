import React, { useState } from 'react';
import { useAppDispatch, useFeeds, useTranslation } from '@/store';
import { SearchConfiguration } from '@/models/SearchConfigurations';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import SearchConfigurationType from '@/enums/search-configuration-type';
import SearchConfigurationName from '@/enums/search-configuration-name';
import { createOrUpdateMultipleSearchConfigurationsAction, getSearchConfigurationsAction } from '@/store/search-configurations/action';

const ConversationalSearchConfirmationDialog: React.FC<
    {
        isEnabled: boolean,
        open: boolean
        closeDialog: () => void
    }
> = (
    {
        isEnabled,
        open,
        closeDialog
    }
) => {
        const appDispatch = useAppDispatch();
        const firstFeed = useFeeds().firstFeed;
        const { translations } = useTranslation();
        const [loading, setIsLoading] = useState(false);

        const handleAction = async () => {
            try {
                setIsLoading(true);
                const configurations: Array<SearchConfiguration> = [
                    {
                        feedId: firstFeed?.id ?? 0,
                        type: SearchConfigurationType.SEARCH,
                        name: SearchConfigurationName.CONVERSATIONAL_SEARCH_ENABLED,
                        value: isEnabled ? '0' : '1'
                    }
                ];
                await appDispatch(createOrUpdateMultipleSearchConfigurationsAction(configurations, isEnabled
                    ? translations.conversationalSearch!.conversationalSearchSnackbarDisabledLabel
                    : translations.conversationalSearch!.conversationalSearchSnackbarEnabledLabel));
            } catch (error) {
                await appDispatch(getSearchConfigurationsAction());
            } finally {
                setIsLoading(false);
                closeDialog();
            }
        };

        return (
            <AlertDialog
                loading={loading}
                openDialog={open}
                handleClose={closeDialog}
                handleAction={handleAction}
                disagreeText={translations.conversationalSearch!.conversationalSearchDisagreeText}
                agreeText={
                    isEnabled
                        ? translations.conversationalSearch!.conversationalSearchAgreeTextUnpublish
                        : translations.conversationalSearch!.conversationalSearchAgreeText
                }
                title={
                    isEnabled
                        ? translations.conversationalSearch!.conversationalSearchDialogDisableTitle
                        : translations.conversationalSearch!.conversationalSearchDialogEnableTitle
                }
                confirmationText={
                    isEnabled
                        ? translations.conversationalSearch!.conversationalSearchDisableConfirmText
                        : translations.conversationalSearch!.conversationalSearchEnableConfirmText
                }
            />
        );
    };

export default ConversationalSearchConfirmationDialog;
