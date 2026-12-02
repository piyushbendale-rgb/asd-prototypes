import React from 'react';
import { FormikHelpers, FormikValues } from 'formik';
import { RootState, useAppSelector, useTranslation } from '@/store';
import { CopyCampaignActionType } from '@/enums/copy-campaign-action-type';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { Container, SectionTitle, SelectionHeader, SelectionBox, SubSection, FieldBox, FieldBoxLabel } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/multi-site-copy/styles/CopySelections.style';

type FormData = {
    activeTabIndex: number,
    campaignId: number,
    actions: string[],
    siteIds: string[],
    targetSiteCampaigns: Array<{
        siteId: string;
        campaignId: number | null;
        overwrite: boolean
    }>
};

const CopySelections: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        values: FormikValues;
    }
> = (
    {
        setFieldValue,
        values,
    }
) => {
        const { translations } = useTranslation();
        const { allowedFeatures } = useAppSelector((state: RootState) => state.campaignEditorState);

        const actionTypes = [
            {
                actionType: CopyCampaignActionType.ADDED_PRODUCTS,
                permissionType: CampaignEditorSettingsTypes.PRODUCTS
            },
            {
                actionType: CopyCampaignActionType.REMOVED_PRODUCTS,
                permissionType: CampaignEditorSettingsTypes.PRODUCTS
            },
            {
                actionType: CopyCampaignActionType.FILTERS,
                permissionType: CampaignEditorSettingsTypes.FILTERS
            },
            {
                actionType: CopyCampaignActionType.BOOSTING,
                permissionType: CampaignEditorSettingsTypes.BOOSTS
            },
            {
                actionType: CopyCampaignActionType.BANNERS,
                permissionType: CampaignEditorSettingsTypes.BANNERS
            }
        ];

        return (
            <Container>
                <SectionTitle>
                    {translations.campaignEditor!.copyCampaignSelectionsSectionTitle}
                </SectionTitle>

                <SelectionBox sx={{ height: '498px' }}>
                    <SelectionHeader>
                        {translations.campaignEditor!.copyCampaignSelectionsSectionHeader}
                    </SelectionHeader>

                    {actionTypes.map(({ actionType, permissionType }) => (
                        <SubSection
                            key={actionType}
                            shadow
                            checked={values.actions.some((a: string) => a === actionType)}
                        >
                            <FieldBox>
                                <Checkbox
                                    id={`actions.${actionType}`}
                                    name={`actions.${actionType}`}
                                    checked={values.actions.some((a: string) => a === actionType)}
                                    disabled={!allowedFeatures[permissionType]}
                                    onChange={(e) => {
                                        if (e.target.checked)
                                            setFieldValue('actions', [...values.actions, actionType]);
                                        else
                                            setFieldValue('actions', values.actions.filter((a: string) => a !== actionType));
                                    }}
                                />
                                <FieldBoxLabel>
                                    {translations.campaignEditor?.[`copyCampaignSelections-${actionType}Label`]}
                                </FieldBoxLabel>
                            </FieldBox>
                        </SubSection>
                    ))}
                </SelectionBox>
            </Container>
        );
    };

export default CopySelections;
