import React, { useEffect } from 'react';
import { isEmpty } from '@/utils/object';
import { UserRole } from '@/enums/user-roles';
import Icons from '@/components/ui/common/elements/Icons';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import Box from '@/components/ui/common/elements/layout/Box';
import FeaturePermissionName from '@/enums/feature-permission-name';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import FieldMappingsForm from '@/components/ui/pages/data-configurations/core-mappings/FieldMappingsForm';
import SemanticFieldMappingsForm from '@/components/ui/pages/data-configurations/core-mappings/SemanticFieldMappingsForm';
import HVMFieldConfigurations from '@/components/ui/pages/data-configurations/core-mappings/hvm-field-configurations/Index';
import PersonalizationMappingsForm from '@/components/ui/pages/data-configurations/core-mappings/PersonalizationMappingsForm';
import { PageContainer, TabWithIcon } from '@/components/ui/pages/data-configurations/data-transformations/styles/PageContent.style';
import { getPersonalizationCoreFieldsAction, setFormAction as setPersonalizationCoreFieldsFormAction } from '@/store/personalization-core-fields/action';
import { useAppDispatch, useAppSelector, RootState, useSelectedWebsite, useTranslation, useFields, useFeaturePermissions, useSearchConfigurations } from '@/store';
import { getDisplayFieldSettingsAction, setCoreMappingActiveTabIndexAction, setFormAction as setDisplaySettingFormAction } from '@/store/display-field-settings/action';
import { getSemanticCoreFieldsAction, setFormAction as setSemanticCoreFieldsFormAction, toggleIsLoadingAction as semanticFieldToggleIsLoadingAction } from '@/store/semantic-core-fields/action';
import { getHVMFieldConfigurationsAction, setFormAction as setHVMFieldConfigurationsFormAction, toggleIsLoadingAction as HVMFieldConfigurationsToggleIsLoadingAction } from '@/store/hvm-field-configurations/action';

const PageContent = () => {
    const { isLoading } = useFields();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { featurePermissions } = useFeaturePermissions();
    const { isLoading: isSearchConfigurationsLoading } = useSearchConfigurations();
    const { isLoading: isDisplayFieldSettingsLoading, formState: { edited: fieldFormEdited }, coreMappingActiveTabIndex } = useAppSelector((state: RootState) => state.displayFieldSettingsState);
    const { isLoading: isPersonalizationCoreFieldsLoading, formState: { edited: personalizationFormEdited } } = useAppSelector((state: RootState) => state.personalizationCoreFieldsState);
    const { isLoading: isHVMFieldConfigurationsLoading, formState: { edited: HVMFieldConfigurationsFormEdited } } = useAppSelector((state: RootState) => state.HVMFieldConfigurationsState);
    const { isLoading: isSementicCoreFieldsLoading, formState: { edited: semanticFormEdited } } = useAppSelector((state: RootState) => state.semanticCoreFieldsState);

    useUrlQueryUpdate();

    useEffect(() => {
        if (selectedWebsite.siteId && !isEmpty(featurePermissions)) {
            appDispatch(getDisplayFieldSettingsAction());
            appDispatch(getPersonalizationCoreFieldsAction());

            if (featurePermissions[FeaturePermissionName.CONVERSATIONAL_SEARCH_ENABLED]
                || featurePermissions[FeaturePermissionName.HYBRID_SEARCH_ENABLED]) {
                appDispatch(getHVMFieldConfigurationsAction());
            } else {
                appDispatch(HVMFieldConfigurationsToggleIsLoadingAction(false));
            }

            if (featurePermissions[FeaturePermissionName.CONVERSATIONAL_SEARCH_ENABLED]) {
                appDispatch(getSemanticCoreFieldsAction());
            } else {
                appDispatch(semanticFieldToggleIsLoadingAction(false));
            }
            appDispatch(setCoreMappingActiveTabIndexAction());
        }
    }, [appDispatch, selectedWebsite, featurePermissions]);

    const askPermission = () => {
        return new Promise<boolean>((resolve) => {
            if (coreMappingActiveTabIndex === 0)
                appDispatch(setDisplaySettingFormAction({ type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: resolve }));
            else if (coreMappingActiveTabIndex === 1)
                appDispatch(setPersonalizationCoreFieldsFormAction({ type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: resolve }));
            else if (coreMappingActiveTabIndex === 2)
                appDispatch(setHVMFieldConfigurationsFormAction({ type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: resolve }));
            else if (coreMappingActiveTabIndex === 3)
                appDispatch(setSemanticCoreFieldsFormAction({ type: 'TAB_NAVIGATE_OPEN_DISCARD_DIALOG', discardDialogConfirmationResolver: resolve }));
        });
    };

    const handleChange = async (_event: React.SyntheticEvent, newValue: number) => {
        if (
            fieldFormEdited
            || personalizationFormEdited
            || HVMFieldConfigurationsFormEdited
            || semanticFormEdited
        ) {
            const canSwitch = await askPermission();
            if (!canSwitch) return;
        }
        appDispatch(setCoreMappingActiveTabIndexAction(newValue));
        appDispatch(setDisplaySettingFormAction({ type: 'FORM_RESETED' }));
        appDispatch(setPersonalizationCoreFieldsFormAction({ type: 'FORM_RESETED' }));
        appDispatch(setSemanticCoreFieldsFormAction({ type: 'FORM_RESETED' }));
    };

    return (
        <PageContentLayout>
            <PageSkeleton
                loading={
                    isDisplayFieldSettingsLoading
                    || isPersonalizationCoreFieldsLoading
                    || isEmpty(featurePermissions)
                    || isHVMFieldConfigurationsLoading
                    || isSementicCoreFieldsLoading
                    || isSearchConfigurationsLoading
                    || isLoading
                }
                type={skeletonType.TAB_FORM_VIEW_SKELETON}
            >
                <SecuredRoleBasedAccess
                    orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}
                    fallback={<FieldMappingsForm />}
                >
                    <PageContainer>
                        <Box>
                            <Tabs
                                value={coreMappingActiveTabIndex}
                                onChange={handleChange}
                                aria-label="core-mappings tabs"
                            >
                                <Tab
                                    data-automationtestid='tab-menu-1'
                                    label={translations.coreMappings!.fieldMappingsTabTitle}
                                />
                                <TabWithIcon
                                    data-automationtestid='tab-menu-2'
                                    label={translations.coreMappings!.personalizationMappingsTabTitle}
                                    icon={<Icons.LockOutlined />}
                                    iconPosition='end'
                                />
                                {(featurePermissions[FeaturePermissionName.CONVERSATIONAL_SEARCH_ENABLED]
                                    || featurePermissions[FeaturePermissionName.HYBRID_SEARCH_ENABLED])
                                    && <TabWithIcon
                                        key='tab-menu-3'
                                        data-automationtestid='tab-menu-3'
                                        label={translations.coreMappings!.conversationalSearchMappingsTabTitle}
                                        icon={<Icons.LockOutlined />}
                                        iconPosition='end'
                                    />
                                }
                                {featurePermissions[FeaturePermissionName.CONVERSATIONAL_SEARCH_ENABLED]
                                    && <TabWithIcon
                                        key='tab-menu-4'
                                        data-automationtestid='tab-menu-4'
                                        label={translations.coreMappings!.semanticFieldMappingsTabTitle}
                                        icon={<Icons.LockOutlined />}
                                        iconPosition='end'
                                    />
                                }
                            </Tabs>
                        </Box>
                        <TabPanel value={coreMappingActiveTabIndex} index={0}>
                            <FieldMappingsForm />
                        </TabPanel>
                        <TabPanel value={coreMappingActiveTabIndex} index={1}>
                            <PersonalizationMappingsForm />
                        </TabPanel>
                        {(featurePermissions[FeaturePermissionName.CONVERSATIONAL_SEARCH_ENABLED]
                            || featurePermissions[FeaturePermissionName.HYBRID_SEARCH_ENABLED])
                            && <TabPanel value={coreMappingActiveTabIndex} index={2}>
                                <HVMFieldConfigurations />
                            </TabPanel>
                        }
                        {featurePermissions[FeaturePermissionName.CONVERSATIONAL_SEARCH_ENABLED]
                            && <TabPanel value={coreMappingActiveTabIndex} index={3}>
                                <SemanticFieldMappingsForm />
                            </TabPanel>
                        }
                    </PageContainer>
                </SecuredRoleBasedAccess>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
