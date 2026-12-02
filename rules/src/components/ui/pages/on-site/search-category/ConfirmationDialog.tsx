import React, { useState } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { SearchConfiguration } from '@/models/SearchConfigurations';
import Button from '@/components/ui/common/elements/input/Button/Index';
import SearchConfigurationType from '@/enums/search-configuration-type';
import SearchConfigurationName from '@/enums/search-configuration-name';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { useAppDispatch, useFeeds, useSearchConfigurations, useTranslation } from '@/store';
import { Dialog } from '@/components/ui/pages/on-site/search-category/styles/PageContent.style';
import { createOrUpdateMultipleSearchConfigurationsAction, getSearchConfigurationsAction } from '@/store/search-configurations/action';
import { Container, DialogBody, DialogAction, SubmitButton } from '@/components/ui/pages/on-site/search-category/styles/ConfirmationForm.style';

const ConfirmationDialog: React.FC<
    {
        isDialogOpen: boolean
        setIsDialogOpen: React.Dispatch<React.SetStateAction<boolean>>,
    }
> = (
    {
        isDialogOpen,
        setIsDialogOpen
    }
) => {
        const appDispatch = useAppDispatch();
        const firstFeed = useFeeds().firstFeed;
        const { translations } = useTranslation();
        const [isSaving, setIsSaving] = useState(false);
        const { searchConfigurations } = useSearchConfigurations();
        const isSearchEnabled = searchConfigurations[SearchConfigurationName.PERSONALIZED_BY_DEFAULT]?.value === '1';

        const handleClick = async () => {
            const currentValue = searchConfigurations[SearchConfigurationName.PERSONALIZED_BY_DEFAULT]?.value ?? '0';
            try {
                setIsSaving(true);
                const configurations: Array<SearchConfiguration> = [
                    {
                        feedId: firstFeed?.id ?? 0,
                        type: SearchConfigurationType.SEARCH,
                        name: SearchConfigurationName.PERSONALIZED_BY_DEFAULT,
                        value: currentValue === '0' ? '1' : '0'
                    }
                ];
                await appDispatch(createOrUpdateMultipleSearchConfigurationsAction(configurations,
                    currentValue === '0'
                        ? translations.searchAndCategory!.searchEnabledSnackbarText
                        : translations.searchAndCategory!.searchDisabledSnackbarText));
                setIsDialogOpen(false);
            } catch (error) {
                appDispatch(getSearchConfigurationsAction());
            } finally {
                setIsSaving(false);
            }
        };

        return (
            <Dialog
                open={isDialogOpen}
                onClose={() => setIsDialogOpen(false)}
            >
                <Box>
                    <DialogBody>
                        <Container>
                            <Typography>
                                {isSearchEnabled
                                    ? translations.searchAndCategory!.searchFormHeaderDisableTitle
                                    : translations.searchAndCategory!.searchFormHeaderEnableTitle}
                            </Typography>
                            <Typography>
                                {isSearchEnabled
                                    ? translations.searchAndCategory!.searchFormTitleDisableText
                                    : translations.searchAndCategory!.searchFormTitleText
                                }
                            </Typography>
                        </Container>
                    </DialogBody>
                    <DialogAction>
                        <Button
                            disabled={isSaving}
                            variant='outlined'
                            onClick={() => setIsDialogOpen(false)}
                        >
                            {translations.searchAndCategory!.searchFormDicardText}
                        </Button>
                        <SubmitButton
                            onClick={handleClick}
                            isSaving={false}
                            isSearchEnabled={isSearchEnabled}
                            sx={isSearchEnabled ? { background: '#BF360C' } : {}}
                        >
                            <Box>
                                {isSearchEnabled
                                    ? translations.searchAndCategory!.searchFormSubmitTextDisabled
                                    : translations.searchAndCategory!.searchFormSubmitTextEnabled}
                            </Box>
                        </SubmitButton>
                    </DialogAction>
                </Box>
            </Dialog>
        );
    };

export default ConfirmationDialog;
