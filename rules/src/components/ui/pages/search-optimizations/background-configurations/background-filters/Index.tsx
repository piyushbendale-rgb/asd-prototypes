import React from 'react';
import { emitEvent } from '@/hooks/useEventBus';
import Icons from '@/components/ui/common/elements/Icons';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Box from '@/components/ui/common/elements/layout/Box';
import { setFormAction } from '@/store/background-filter/action';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { RootState, useAppSelector, useAppDispatch, useTranslation } from '@/store';
import { Dialog } from '@/components/ui/pages/search-optimizations/background-configurations/styles/PageContent.style';
import EmptyList from '@/components/ui/pages/search-optimizations/background-configurations/background-filters/EmptyList';
import BackgroundFilterForm from '@/components/ui/pages/search-optimizations/background-configurations/background-filters/BackgroundFilterForm';
import BackgroundFilterList from '@/components/ui/pages/search-optimizations/background-configurations/background-filters/BackgroundFilterList';
import { TabContentBox } from '@/components/ui/pages/search-optimizations/background-configurations/background-filters/styles/BackgroundFilters.style';

const BackgroundFilters = () => {
    const { fields } = useAppSelector((state: RootState) => state.fieldsState);
    const { formState, backgroundFilters } = useAppSelector((state: RootState) => state.backgroundFiltersState);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    useUrlQueryUpdate();

    const openCreateForm = () => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => {
        appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
    };

    return (
        <PageContentLayout>
            <TabContentBox>
                <Box>
                    <Typography data-automationtestid='content-title'>
                        {translations.backgroundConfigurations!.filterTabPanelHeaderLabel}
                    </Typography>
                    <Typography data-automationtestid='content-subtitle'>
                        {translations.backgroundConfigurations!.filterTabPanelSubheaderLabel}
                    </Typography>
                </Box>
                <Box>
                    <Button
                        startIcon={<Icons.Add />}
                        variant='contained'
                        onClick={openCreateForm}
                        data-automationtestid='addbutton'
                    >
                        {translations.backgroundConfigurations!.addFilterButtonLabel}
                    </Button>
                </Box>
            </TabContentBox>

            <Box sx={{ width: '100%' }}>
                {fields.length > 0 && backgroundFilters.length > 0 ? (
                    <BackgroundFilterList />
                ) : (
                    <EmptyList />
                )}
            </Box>
            <Dialog
                open={formState.openDialog}
                title={
                    formState.formType === 'create'
                        ? translations.backgroundConfigurations!.createFormCreateTitle
                        : translations.backgroundConfigurations!.createFormEditTitle}
                onClose={closeForm}
                TransitionProps={{
                    onExited: () => {
                        if (!formState.edited) {
                            emitEvent('URL_QUERY_REMOVE', ['editid']);
                        }
                    }
                }}
            >
                <BackgroundFilterForm />
            </Dialog>
        </PageContentLayout>
    );
};

export default BackgroundFilters;
