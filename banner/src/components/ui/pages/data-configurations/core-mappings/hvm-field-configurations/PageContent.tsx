import { emitEvent } from '@/hooks/useEventBus';
import Icons from '@/components/ui/common/elements/Icons';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { setFormAction } from '@/store/hvm-field-configurations/action';
import SearchConfigurationName from '@/enums/search-configuration-name';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MaxLimitBanner from '@/components/ui/common/max-limit-banner/Index';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { setCurrentHVMFieldConfigurations } from '@/store/hvm-field-configurations/slice';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { RootState, useAppSelector, useAppDispatch, useTranslation, useSearchConfigurations } from '@/store';
import HVMFieldConfigurationsForm from '@/components/ui/pages/data-configurations/core-mappings/hvm-field-configurations/HVMFieldConfigurationsForm';
import HVMFieldConfigurationsList from '@/components/ui/pages/data-configurations/core-mappings/hvm-field-configurations/HVMFieldConfigurationsList';
import { Dialog, PageButtonContainer, InfoBanner } from '@/components/ui/pages/data-configurations/core-mappings/hvm-field-configurations/styles/PageContent.style';

const MAX_FIELDS_LIMIT = 30;

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { searchConfigurations } = useSearchConfigurations();
    const { HVMFieldConfigurations, isLoading, formState } = useAppSelector((state: RootState) => state.HVMFieldConfigurationsState);

    useUrlQueryUpdate();

    const openCreateForm = () => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => {
        appDispatch(setFormAction({
            type: formState.edited
                ? 'OPEN_DISCARD_DIALOG'
                : 'CLOSE_FORM'
        }));
        appDispatch(setCurrentHVMFieldConfigurations(null));
    };

    return (
        <PageContentLayout>
            <PageSkeleton loading={isLoading} type={skeletonType.TABLE_SKELETON}>
                <>
                    <PageButtonContainer>
                        <Box>
                            <Typography>
                                {translations.coreMappings!.conversationalMappingsTabPanelHeaderLabel}
                            </Typography>
                            <Typography>
                                {translations.coreMappings!.conversationalMappingsTabPanelSubheaderLabel}
                                <br />
                                {translations.coreMappings!.conversationalMappingsTabPanelSubheaderLabelNote}
                            </Typography>
                        </Box>
                        <Button
                            startIcon={<Icons.Add />}
                            variant='contained'
                            onClick={openCreateForm}
                            disabled={HVMFieldConfigurations.length >= MAX_FIELDS_LIMIT}
                            data-automationtestid='addbutton'
                        >
                            {translations.coreMappings!.addConversationalMappingButtonLabel}
                        </Button>
                    </PageButtonContainer>

                    {(Number(searchConfigurations?.[SearchConfigurationName.CONVERSATIONAL_SEARCH_ENABLED]?.value) === 1
                        || Number(searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_ENABLED]?.value) === 1)
                        && HVMFieldConfigurations.filter((field) => field.enabled).length === 1
                        && <InfoBanner>
                            <Typography>
                                {translations.coreMappings!.conversationalMappingListLastEnabledFieldTooltip}
                            </Typography>
                        </InfoBanner>
                    }

                    <Box sx={{ width: '100%' }}>
                        <Box sx={{ marginInline: '24px', mb: '20px' }}>
                            <MaxLimitBanner
                                message={translations.coreMappings!.maxConversationalMappingLimitReached}
                                maxLimit={MAX_FIELDS_LIMIT}
                                currentRecordsCount={HVMFieldConfigurations.length}
                            />
                        </Box>
                        <HVMFieldConfigurationsList />
                    </Box>
                    <Dialog
                        open={formState.openDialog}
                        title={
                            formState.formType === 'create'
                                ? translations.coreMappings!.createFormConversationalCreateTitle
                                : translations.coreMappings!.createFormConversationalEditTitle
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
                        <HVMFieldConfigurationsForm />
                    </Dialog>
                </>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
