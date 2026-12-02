import { useState } from 'react';
import { FormikValues } from 'formik';
import { OpenInNewOutlined } from '@mui/icons-material';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import FeaturePermissionName from '@/enums/feature-permission-name';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { useAppDispatch, useFeaturePermissions, useTranslation } from '@/store';
import DiscardConfirmationActionDialog from '@/components/ui/common/discard-confirmation-action-dialog/Index';
import { getShopifyEtlAuthorizationUrlAction, revokeShopifyEtlPersonalizationAccessAction } from '@/store/shopify-etl/action';
import { TitleBox, Title, SubSection, SubTitle } from '@/components/ui/pages/data-connectors/data-sources/shopify/styles/Personalization.style';

const Personalization: React.FC<
    {
        values: FormikValues
    }
> = (
    {
        values
    }
) => {

        const appDispatch = useAppDispatch();
        const [open, setOpen] = useState(false);
        const [loading, setLoading] = useState(false);
        const { translations } = useTranslation();
        const { featurePermissions } = useFeaturePermissions();

        const handleShopifyAuthorization = async () => {
            const authorizationUrl = await appDispatch(getShopifyEtlAuthorizationUrlAction('personalization', values.username, true));
            if (authorizationUrl) {
                window.location.href = `${authorizationUrl}`;
            }
        };

        return (
            <>
                {
                    featurePermissions[FeaturePermissionName.PERSONALIZATION_SHOPIFY_DATA_ACCESS]
                    && <SubSection shadow={true} checked={values?.shopifyElevatedToken?.length > 0}>
                        <SubSection>
                            <TitleBox>
                                <Box>
                                    <Box>
                                        {
                                            values?.shopifyElevatedToken?.length > 0 &&
                                            <Icons.CheckCircleOutlineOutlined color='success' />
                                        }
                                        <Title>
                                            {translations.shopify!.personalizationDataAccessLabel}
                                        </Title>
                                    </Box>
                                    <SubTitle>
                                        {
                                            values?.shopifyElevatedToken?.length > 0
                                                ? translations.shopify!.personalizationDataAccessGrantedDescription
                                                : translations.shopify!.personalizationDataAccessRevokedDescription
                                        }
                                    </SubTitle>
                                </Box>
                                {
                                    values?.shopifyElevatedToken?.length > 0
                                        ? <Button
                                            variant='outlined'
                                            sx={{ minWidth: '170px' }}
                                            onClick={() => setOpen(true)}
                                        >
                                            {translations.shopify!.personalizationDataAccessRevokeAccess}
                                        </Button>
                                        : <Button
                                            variant='contained'
                                            sx={{ minWidth: '170px' }}
                                            onClick={handleShopifyAuthorization}
                                            endIcon={<OpenInNewOutlined />}
                                        >
                                            {translations.shopify!.personalizationDataAccessGrantAccess}
                                        </Button>
                                }
                            </TitleBox>
                        </SubSection>
                    </SubSection>
                }
                <DiscardConfirmationActionDialog
                    loading={loading}
                    openDialog={open}
                    handleClose={() => setOpen(false)}
                    handleAction={async () => {
                        setLoading(true);
                        await appDispatch(revokeShopifyEtlPersonalizationAccessAction());
                        setLoading(false);
                        setOpen(false);
                    }}
                    confirmationText={translations.shopify!.discardChangesPersonalizationConfirmationText}
                    title={translations.shopify!.discardChangesPersonalizationTitle}
                    agreeText={translations.shopify!.discardChangesPersonalizationAgreeText}
                    disagreeText={translations.shopify!.discardChangesPersonalizationDisagreeText}
                />
            </>
        );
    };

export default Personalization;
