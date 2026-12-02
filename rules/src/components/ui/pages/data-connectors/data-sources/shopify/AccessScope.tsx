import { FormikValues } from 'formik';
import { OpenInNewOutlined } from '@mui/icons-material';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { getShopifyEtlAuthorizationUrlAction } from '@/store/shopify-etl/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { TitleBox, Title, SubSection, SubTitle } from '@/components/ui/pages/data-connectors/data-sources/shopify/styles/AccessScope.style';

const AccessScope: React.FC<
    {
        values: FormikValues
    }
> = (
    {
        values
    }
) => {

        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const shopify = useAppSelector((state: RootState) => state.shopifyEtlState);
        const hasMissingScope = (shopify.shopifyAccessScope ?? []).filter(scope => !shopify.appInfo?.accessScopes?.includes(scope));

        const handleShopifyAuthorization = async () => {
            const authorizationUrl = await appDispatch(getShopifyEtlAuthorizationUrlAction('access-scope', values.username, values.shopifyElevatedToken && values.shopifyElevatedToken?.length > 0));
            if (authorizationUrl) {
                window.location.href = `${authorizationUrl}`;
            }
        };

        return (
            <>
                <SubSection shadow={true} checked={hasMissingScope.length === 0}>
                    <SubSection>
                        <TitleBox>
                            <Box>
                                <Box>
                                    {
                                        hasMissingScope.length === 0 &&
                                        <Icons.CheckCircleOutlineOutlined color='success' />
                                    }
                                    <Title>
                                        {translations.shopify!.accessScopeLabel}
                                    </Title>
                                </Box>
                                <SubTitle>
                                    {
                                        hasMissingScope.length !== 0 ?
                                            translations.shopify!.upcomingAccessScopeMessage
                                            : translations.shopify!.accessScopeVerifyLabel
                                    }
                                </SubTitle>
                            </Box>
                            {
                                hasMissingScope.length !== 0 &&
                                <Button
                                    sx={{ minWidth: '170px' }}
                                    variant='contained'
                                    onClick={handleShopifyAuthorization}
                                    endIcon={<OpenInNewOutlined />}
                                >
                                    {translations.shopify!.accessScopeVerifyLabel}
                                </Button>
                            }
                        </TitleBox>
                    </SubSection>
                </SubSection>
            </>
        );
    };

export default AccessScope;
