import React from 'react';
import { Typography } from '@mui/material';
import { emitEvent } from '@/hooks/useEventBus';
import Icons from '@/components/ui/common/elements/Icons';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Box from '@/components/ui/common/elements/layout/Box';
import { setFormAction } from '@/store/auto-complete-blocklist/action';
import Button from '@/components/ui/common/elements/input/Button/Index';
import MaxLimitBanner from '@/components/ui/common/max-limit-banner/Index';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import EmptyList from '@/components/ui/pages/search-optimizations/auto-complete/auto-complete-blocklist/EmptyList';
import AutoCompleteBlockListForm from '@/components/ui/pages/search-optimizations/auto-complete/auto-complete-blocklist/AutoCompleteBlockListForm';
import AutoCompleteBlocklistList from '@/components/ui/pages/search-optimizations/auto-complete/auto-complete-blocklist/AutoCompleteBlocklistList';
import { PageButtonContainer, Dialog, TabContentBox } from '@/components/ui/pages/search-optimizations/auto-complete/auto-complete-curations/styles/Index.style';

const MAX_EXCLUDE_TERMS = 10;

const AutoCompleteBlockList = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { formState, autoCompleteBlockList } = useAppSelector((state: RootState) => state.autoCompleteBlockListState);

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
                                {translations.autoComplete!.createFormInfoTitle}
                            </Typography>
                            <Typography>
                                {translations.autoComplete!.createAutoCompleteBlockListFormInfoSubTitle}
                            </Typography>
                        </Box>
                    </TabContentBox>
                    <Button
                        startIcon={<Icons.Add />}
                        variant="contained"
                        onClick={openCreateForm}
                        data-automationtestid='addbutton'
                        disabled={autoCompleteBlockList.length >= MAX_EXCLUDE_TERMS}
                    >
                        {translations.autoComplete!.createExcludeTermFormCreateTitle}
                    </Button>
                </PageButtonContainer>

                <Box sx={{ width: '100%' }}>
                    <MaxLimitBanner
                        message={translations.autoComplete!.maxExcludeTermLimitReachedBanner}
                        maxLimit={MAX_EXCLUDE_TERMS}
                        currentRecordsCount={autoCompleteBlockList.length}
                    />
                </Box>

                <Box sx={{ width: '100%' }}>
                    {autoCompleteBlockList.length > 0 ? (
                        <AutoCompleteBlocklistList />
                    ) : (
                        <EmptyList />
                    )}
                </Box>
                <Dialog
                    open={formState.openDialog}
                    title={
                        formState.formType === 'create'
                            ? translations.autoComplete!.createExcludeTermFormCreateTitle
                            : translations.autoComplete!.createExcludeTermFormEditTitle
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
                    <AutoCompleteBlockListForm />
                </Dialog>
            </>
        </PageContentLayout>
    );

};

export default AutoCompleteBlockList;
