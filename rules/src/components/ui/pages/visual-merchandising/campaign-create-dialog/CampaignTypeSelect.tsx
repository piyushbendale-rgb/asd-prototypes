import * as React from 'react';
import { FormikHelpers } from 'formik';
import Box from '@/components/ui/common/elements/layout/Box';
import { useTranslation, useFeaturePermissions } from '@/store';
import DialogCard from '@/components/ui/common/dialog-card/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { CampaignContextSelectFormData } from '@/store/campaign-editor/slice';
import { campaignContexts } from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/constants';
import { Container, CampaignTypeSelectDescription } from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/styles/CampaignTypeSelect.style';

const CampaignTypeSelect: React.FC<
    {
        setFieldValue: FormikHelpers<CampaignContextSelectFormData>['setFieldValue'],
        triggerType: string
    }
> = (
    {
        setFieldValue,
        triggerType
    }
) => {
        const { translations } = useTranslation();
        const { featurePermissions } = useFeaturePermissions();

        return (
            <Box>
                <Typography data-automationtestid='form-body-title'>
                    {translations.campaignCreate!['createCampaignDialogFormTitle_campaign-select']}
                </Typography>
                <Container>
                    {
                        React.Children.toArray(campaignContexts.map((option) => {
                            if (option.permission === '' || featurePermissions[option.permission]) {
                                return (
                                    <DialogCard
                                        isSelected={triggerType === option.key}
                                        data-automationtestid='form-card'
                                        onClick={() => setFieldValue('triggerType', option.key)}
                                        header={{
                                            style: { paddingTop: 0, paddingLeft: 0, paddingRight: 0 },
                                            title: translations.campaignCreate![`campaignTitle-${option.type}`]
                                        }}
                                    >
                                        <CampaignTypeSelectDescription
                                            data-automationtestid='form-card-subtitle'>
                                            {translations.campaignCreate![`campaignDescription-${option.type}`]}
                                        </CampaignTypeSelectDescription>
                                    </DialogCard>
                                );
                            }
                            return null;
                        }))
                    }
                </Container>
            </Box>
        );
    };

export default CampaignTypeSelect;
