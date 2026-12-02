import React from 'react';
import { Typography } from '@mui/material';
import { emitEvent } from '@/hooks/useEventBus';
import Icons from '@/components/ui/common/elements/Icons';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Box from '@/components/ui/common/elements/layout/Box';
import { setFormAction } from '@/store/auto-complete-curations/action';
import Button from '@/components/ui/common/elements/input/Button/Index';
import MaxLimitBanner from '@/components/ui/common/max-limit-banner/Index';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import EmptyList from '@/components/ui/pages/search-optimizations/auto-complete/auto-complete-curations/EmptyList';
import CustomPopularSearchesList from '@/components/ui/pages/search-optimizations/auto-complete/auto-complete-curations/AutoCompleteCurationsList';
import AutoCompleteCurationsForm from '@/components/ui/pages/search-optimizations/auto-complete/auto-complete-curations/AutoCompleteCurationsForm';
import { PageButtonContainer, Dialog, TabContentBox } from '@/components/ui/pages/search-optimizations/auto-complete/auto-complete-curations/styles/Index.style';

const MAX_CUSTOM_SEARCHES = 5;

const AutoCompleteCurations = () => {
    const { formState, autoCompleteCurations } = useAppSelector((state: RootState) => state.autoCompleteCurationsState);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    useUrlQueryUpdate();

    const openCreateForm = () => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => {
        appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
    };

    return (
        <PageContentLayout>
            <>
                <PageButtonContainer>
                    <TabContentBox>
                        <Box>
                            <Typography>
                                {translations.autoComplete!.createCustomPopularSearchFormInfoTitle}
                            </Typography>
                            <Typography>
                                {translations.autoComplete!.createAutoCompleteCurationFormInfoSubTitle}
                            </Typography>
                        </Box>
                    </TabContentBox>
                    <Button
                        startIcon={<Icons.Add />}
                        variant="contained"
                        onClick={openCreateForm}
                        data-automationtestid='addbutton'
                        disabled={autoCompleteCurations.length >= MAX_CUSTOM_SEARCHES}
                    >
                        {translations.autoComplete!.createCustomPopularSearchFormCreateTitle}
                    </Button>
                </PageButtonContainer>

                <Box sx={{ width: '100%' }}>
                    <MaxLimitBanner
                        message={translations.autoComplete!.maxCustomSearchLimitReachedBanner}
                        maxLimit={MAX_CUSTOM_SEARCHES}
                        currentRecordsCount={autoCompleteCurations.length}
                    />
                </Box>

                <Box sx={{ width: '100%' }}>
                    {autoCompleteCurations.length > 0 ? (
                        <CustomPopularSearchesList />
                    ) : (
                        <EmptyList />
                    )}
                </Box>
                <Dialog
                    open={formState.openDialog}
                    title={
                        formState.formType === 'create'
                            ? translations.autoComplete!.createCustomPopularSearchFormCreateTitle
                            : translations.autoComplete!.createCustomPopularSearchFormEditTitle
                    }
                    onClose={closeForm}
                    TransitionProps={{
                        onExited: () => {
                            if (!formState.edited) {
                                emitEvent('URL_QUERY_REMOVE', ['editid']);
                            }
                        }
                    }}
                >
                    <AutoCompleteCurationsForm />
                </Dialog>
            </>
        </PageContentLayout>
    );

};

export default AutoCompleteCurations;
