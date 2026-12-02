import React from 'react';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Switch from '@/components/ui/common/elements/input/Switch';
import Typography from '@/components/ui/common/elements/layout/Typography';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { setFieldSettingsEditingModeAction } from '@/store/fields/fieldSettings-action';
import { useTranslation, useFields, RootState, useAppSelector, useAppDispatch } from '@/store';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';
import FieldSettingsList from '@/components/ui/pages/data-configurations/field-settings/FieldSettingsList';
import { PageContainer, FieldUpdateStatusMessage, Container, InfoBanner, Loader } from '@/components/ui/pages/data-configurations/field-settings/styles/PageContent.style';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { fieldSettingsChangesStatus, fieldSettingsEditingMode, isLoading } = useFields();
    const { screenSize } = useAppSelector((state: RootState) => state.appConfigState);

    return (
        <PageContentLayout>
            <PageSkeleton
                loading={isLoading || screenSize.width === 0}
                type={skeletonType.ADMIN_TABLE_SKELETON}
            >
                <PageContainer>
                    <Box>
                        <InfoBanner>
                            <ReplaceStringKeyword
                                inputText={translations.fieldSettings!.infoBannerText}
                                searchText='__LINK__'>
                                <Link
                                    href={translations.fieldSettings!.infoBannerTextLink}
                                    target='_blank'
                                    label={translations.fieldSettings!.infoBannerTextReplace}
                                    showUnderline={true}
                                />
                            </ReplaceStringKeyword>
                        </InfoBanner>
                        <Container>
                            <Typography>
                                {translations.fieldSettings!.fieldSettingsListEditingModeLabel}
                            </Typography>
                            <Switch
                                checked={fieldSettingsEditingMode === true}
                                label={fieldSettingsEditingMode
                                    ? translations.fieldSettings!.fieldSettingsListEditingModeEnabledLabel
                                    : translations.fieldSettings!.fieldSettingsListEditingModeDisabledLabel
                                }
                                onChange={(e) => appDispatch(setFieldSettingsEditingModeAction(e.target.checked === true ? true : null))}
                            />
                            {
                                fieldSettingsChangesStatus !== 'INITIAL'
                                && <FieldUpdateStatusMessage>
                                    <Typography>
                                        {
                                            fieldSettingsChangesStatus === 'SAVING'
                                            && <Loader><CircularProgress /></Loader>
                                        }
                                        {
                                            fieldSettingsChangesStatus === 'SAVED'
                                                ? translations.fieldSettings!.fieldSettingsChangesSaved
                                                : translations.fieldSettings!.fieldSettingsChangesSaving
                                        }
                                    </Typography>
                                    {
                                        fieldSettingsChangesStatus === 'SAVED'
                                        && <Icons.CheckOutlined />
                                    }
                                </FieldUpdateStatusMessage>
                            }
                        </Container>
                        {/* When editing mode is off, clicking data table will show form action bar which asks for enable editing mode */}
                        <FieldSettingsList />
                    </Box>

                    <FormActionSavebar
                        variantType={fieldSettingsEditingMode ? 'EDITING' : 'WARNING'}
                        saveButtonLabel={
                            fieldSettingsEditingMode
                                ? translations.fieldSettings!.fieldSettingsModeDisabled
                                : translations.fieldSettings!.fieldSettingsModeEnabled
                        }
                        discardButtonLabel={
                            fieldSettingsEditingMode
                                ? undefined
                                : translations.fieldSettings!.fieldSettingsModeDismiss
                        }
                        message={
                            fieldSettingsEditingMode
                                ? translations.fieldSettings!.fieldSettingsModeEnabledLabel
                                : translations.fieldSettings!.fieldSettingsModeDisabledLabel
                        }
                        onSave={() => appDispatch(setFieldSettingsEditingModeAction(fieldSettingsEditingMode ? null : true))} //toggling off editing mode to null when it is true, and making it true if it is false
                        onDiscard={!fieldSettingsEditingMode ? () => appDispatch(setFieldSettingsEditingModeAction((null))) : undefined} //toggling off editing mode to null
                        isSaving={false}
                        open={fieldSettingsEditingMode !== null}
                    />
                </PageContainer>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
