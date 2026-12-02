import { useState } from 'react';
import { CircularProgress } from '@mui/material';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { StoreConfigurationName } from '@/enums/store-configuration-name';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { createShopifyStoreFrontAction, deleteShopifyStoreFrontAction } from '@/store/shopify-etl/action';
import DiscardConfirmationActionDialog from '@/components/ui/common/discard-confirmation-action-dialog/Index';
import { TitleBox, Title, SubSection, SubTitle } from '@/components/ui/pages/data-connectors/data-sources/shopify/styles/WebPixel.style';

const StoreFront: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const { translations } = useTranslation();
    const { storeConfigurations } = useAppSelector((state: RootState) => state.storeConfigurationsState);
    const hasStoreFrontEnabled = storeConfigurations?.find(({ keyName, deletedAt }) => keyName === StoreConfigurationName.SHOPIFY_STORE_FRONT_TOKEN_ID && !deletedAt)?.keyValue;

    return (
        <>
            <SubSection shadow={true} checked={Boolean(hasStoreFrontEnabled)}>
                <SubSection>
                    <TitleBox>
                        <Box>
                            <Box>
                                {hasStoreFrontEnabled && <Icons.CheckCircleOutlineOutlined color='success' />}
                                <Title>{translations.shopify!.storeFrontAccessLabel}</Title>
                            </Box>
                            <SubTitle>
                                {
                                    hasStoreFrontEnabled
                                        ? translations.shopify?.storeFrontAccessGrantedDescription
                                        : translations.shopify!.storeFrontAccessRevokedDescription
                                }
                            </SubTitle>
                        </Box>
                        {
                            hasStoreFrontEnabled
                                ? <Button
                                    variant='outlined'
                                    sx={{ minWidth: '170px' }}
                                    onClick={() => setOpen(true)}
                                >
                                    {translations.shopify!.storeFrontAccessRevokeAccess}
                                </Button>
                                : <Button
                                    variant='contained'
                                    sx={{ minWidth: '170px' }}
                                    onClick={async () => {
                                        setLoading(true);
                                        await appDispatch(createShopifyStoreFrontAction());
                                        setLoading(false);
                                    }}
                                    endIcon={
                                        loading && (
                                            <CircularProgress
                                                size={20}
                                                color='inherit'
                                            />
                                        )
                                    }
                                >
                                    {translations.shopify!.storeFrontAccessGrantAccess}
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
                    await appDispatch(deleteShopifyStoreFrontAction());
                    setLoading(false);
                    setOpen(false);
                }}
                confirmationText={translations.shopify!.discardChangesStorefrontConfirmationText}
                title={translations.shopify!.discardChangesStorefrontTitle}
                agreeText={translations.shopify!.discardChangesStorefrontAgreeText}
                disagreeText={translations.shopify!.discardChangesStorefrontDisagreeText}
            />
        </>
    );
};

export default StoreFront;
