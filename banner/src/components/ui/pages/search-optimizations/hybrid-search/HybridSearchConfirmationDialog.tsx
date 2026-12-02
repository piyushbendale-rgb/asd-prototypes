import React, { useState } from 'react';
import { useAppDispatch, useTranslation, useFeeds } from '@/store';
import { SearchConfiguration } from '@/models/SearchConfigurations';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import SearchConfigurationType from '@/enums/search-configuration-type';
import SearchConfigurationName from '@/enums/search-configuration-name';
import { createOrUpdateMultipleSearchConfigurationsAction, getSearchConfigurationsAction } from '@/store/search-configurations/action';

const HybridSearchConfirmationDialog: React.FC<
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
                        name: SearchConfigurationName.HYBRID_SEARCH_ENABLED,
                        value: isEnabled ? '0' : '1'
                    }
                ];
                await appDispatch(createOrUpdateMultipleSearchConfigurationsAction(configurations, isEnabled
                    ? translations.hybridSearch!.hybridSearchSnackbarDisabledLabel
                    : translations.hybridSearch!.hybridSearchSnackbarEnabledLabel));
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
                disagreeText={translations.hybridSearch!.hybridSearchDisagreeText}
                agreeText={
                    isEnabled
                        ? translations.hybridSearch!.hybridSearchAgreeTextUnpublish
                        : translations.hybridSearch!.hybridSearchAgreeText
                }
                title={
                    isEnabled
                        ? translations.hybridSearch!.hybidSearchDialogDisableTitle
                        : translations.hybridSearch!.hybridSearchDialogEnableTitle
                }
                confirmationText={
                    isEnabled
                        ? translations.hybridSearch!.hybridSearchDisableConfirmText
                        : translations.hybridSearch!.hybridSearchEnableConfirmText
                }
            />
        );
    };

export default HybridSearchConfirmationDialog;
