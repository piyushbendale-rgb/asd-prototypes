import { useState } from 'react';
import { FormikValues } from 'formik';
import { OpenInNewOutlined } from '@mui/icons-material';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { StoreConfigurationName } from '@/enums/store-configuration-name';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DiscardConfirmationActionDialog from '@/components/ui/common/discard-confirmation-action-dialog/Index';
import { deleteShopifyEtlWebPixelAction, getShopifyEtlAuthorizationUrlAction } from '@/store/shopify-etl/action';
import { TitleBox, Title, SubSection, SubTitle } from '@/components/ui/pages/data-connectors/data-sources/shopify/styles/WebPixel.style';

const WebPixel: React.FC<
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
        const { storeConfigurations } = useAppSelector((state: RootState) => state.storeConfigurationsState);
        const hasWebPixelEnabled = storeConfigurations?.find(({ keyName, deletedAt }) => keyName === StoreConfigurationName.SHOPIFY_WEBPIXEL_ID && !deletedAt)?.keyValue;

        const handleShopifyAuthorization = async () => {
            const authorizationUrl = await appDispatch(getShopifyEtlAuthorizationUrlAction('webpixel', values.username, values.shopifyElevatedToken && values.shopifyElevatedToken?.length > 0));
            if (authorizationUrl) {
                window.location.href = `${authorizationUrl}`;
            }
        };

        return (
            <>
                <SubSection shadow={true} checked={Boolean(hasWebPixelEnabled)}>
                    <SubSection>
                        <TitleBox>
                            <Box>
                                <Box>
                                    {
                                        hasWebPixelEnabled &&
                                        <Icons.CheckCircleOutlineOutlined color='success' />
                                    }
                                    <Title>
                                        {translations.shopify!.webPixelTrackingLabel}
                                    </Title>
                                </Box>
                                <SubTitle>
                                    {
                                        hasWebPixelEnabled
                                            ? translations.shopify?.webPixelTrackingEnabledDescription
                                            : translations.shopify!.webPixelTrackingDisabledDescription
                                    }
                                </SubTitle>
                            </Box>
                            {
                                hasWebPixelEnabled
                                    ? <Button
                                        variant='outlined'
                                        sx={{ minWidth: '170px' }}
                                        onClick={() => setOpen(true)}
                                    >
                                        {translations.shopify!.webPixelTrackingDisableTracking}
                                    </Button>
                                    : <Button
                                        variant='contained'
                                        sx={{ minWidth: '170px' }}
                                        endIcon={<OpenInNewOutlined />}
                                        onClick={handleShopifyAuthorization}
                                    >
                                        {translations.shopify!.webPixelTrackingEnableTracking}
                                    </Button>
                            }
                        </TitleBox>
                    </SubSection>
                </SubSection>
                <DiscardConfirmationActionDialog
                    loading={loading}
                    openDialog={open}
                    handleClose={() => setOpen(false)}
                    handleAction={async () => {
                        setLoading(true);
                        await appDispatch(deleteShopifyEtlWebPixelAction());
                        setLoading(false);
                        setOpen(false);
                    }}
                    confirmationText={translations.shopify!.discardChangesWebPixelConfirmationText}
                    title={translations.shopify!.discardChangesWebPixelTitle}
                    agreeText={translations.shopify!.discardChangesWebPixelAgreeText}
                    disagreeText={translations.shopify!.discardChangesWebPixelDisagreeText}
                />
            </>
        );
    };

export default WebPixel;
