import React, { useEffect } from 'react';
import { emitEvent } from '@/hooks/useEventBus';
import Icons from '@/components/ui/common/elements/Icons';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import MaxLimitBanner from '@/components/ui/common/max-limit-banner/Index';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { MAX_SPELL_CORRECTION_BLOCKLIST_LIMIT } from '@/store/spell-correction-blocklist/slice';
import EmptyList from '@/components/ui/pages/search-optimizations/spell-correction-blocklist/EmptyList';
import { RootState, useAppDispatch, useAppSelector, useTranslation, useSelectedWebsite } from '@/store';
import { setFormAction, getSpellCorrectionBlocklistAction } from '@/store/spell-correction-blocklist/action';
import { Dialog, PageButtonContainer } from '@/components/ui/pages/search-optimizations/spell-correction-blocklist/styles/PageContent.style';
import SpellCorrectionBlocklistList from '@/components/ui/pages/search-optimizations/spell-correction-blocklist/SpellCorrectionBlocklistList';
import SpellCorrectionBlocklistForm from '@/components/ui/pages/search-optimizations/spell-correction-blocklist/SpellCorrectionBlocklistForm';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { formState, spellCorrectionBlocklist, isLoading } = useAppSelector((state: RootState) => state.spellCorrectionBlocklistState);
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();

    useUrlQueryUpdate();

    useEffect(() => {
        if (selectedWebsite.siteId) {
            appDispatch(getSpellCorrectionBlocklistAction());
        }
    }, [appDispatch, selectedWebsite]);

    const openCreateForm = () => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => {
        appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
    };

    return (
        <PageContentLayout>
            <PageSkeleton
                loading={isLoading}
                type={skeletonType.TABLE_SKELETON}>
                <Box sx={{ marginInline: '24px', mb: '20px', width: '100%' }}>
                    <MaxLimitBanner
                        message={translations.spellCorrectionBlocklist!.maxSpellCorrectionBlockListLimitReached}
                        maxLimit={MAX_SPELL_CORRECTION_BLOCKLIST_LIMIT}
                        currentRecordsCount={spellCorrectionBlocklist.length}
                    />
                </Box>
                <Box sx={{ width: '100%' }}>
                    <PageButtonContainer>
                        <Button
                            disabled={spellCorrectionBlocklist.length >= MAX_SPELL_CORRECTION_BLOCKLIST_LIMIT}
                            startIcon={<Icons.Add />}
                            variant="contained"
                            onClick={openCreateForm}
                            data-automationtestid='addbutton'
                        >
                            {translations.spellCorrectionBlocklist!.addSpellCorrectionBlocklistButtonLabel}
                        </Button>
                    </PageButtonContainer>
                    <Box sx={{ width: '100%' }}>
                        {spellCorrectionBlocklist.length > 0 ? (
                            <SpellCorrectionBlocklistList />
                        ) : (
                            <EmptyList />
                        )}
                    </Box>
                    <Dialog
                        open={formState.openDialog}
                        title={
                            formState.formType === 'create'
                                ? translations.spellCorrectionBlocklist!.createFormCreateTitle
                                : translations.spellCorrectionBlocklist!.createFormEditTitle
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
                        <SpellCorrectionBlocklistForm />
                    </Dialog>
                </Box>
            </PageSkeleton>
        </PageContentLayout >
    );
};

export default PageContent;
