import { FormikValues } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import { setFormAction } from '@/store/shopify-etl/action';
import FeaturePermissionName from '@/enums/feature-permission-name';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { StoreConfigurationName } from '@/enums/store-configuration-name';
import WebPixel from '@/components/ui/pages/data-connectors/data-sources/shopify/WebPixel';
import StoreFront from '@/components/ui/pages/data-connectors/data-sources/shopify/StoreFront';
import AccessScope from '@/components/ui/pages/data-connectors/data-sources/shopify/AccessScope';
import Personalization from '@/components/ui/pages/data-connectors/data-sources/shopify/Personalization';
import { RootState, useAppDispatch, useAppSelector, useFeaturePermissions, useTranslation } from '@/store';
import { Dialog, ExternalConnectorLabelBox, ExternalConnectorLabel, Note, Section, TitleBox, Title, SubSection } from '@/components/ui/pages/data-connectors/data-sources/shopify/styles/StoreDataAccess.style';

const StoreDataAccess: React.FC<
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
        const { featurePermissions } = useFeaturePermissions();
        const { formState, shopifyAccessScope, appInfo } = useAppSelector((state: RootState) => state.shopifyEtlState);
        const { storeConfigurations } = useAppSelector((state: RootState) => state.storeConfigurationsState);
        const hasMissingScope = (shopifyAccessScope ?? []).filter(scope => !appInfo?.accessScopes?.includes(scope));
        const hasWebPixelEnabled = storeConfigurations?.find(({ keyName, deletedAt }) => keyName === StoreConfigurationName.SHOPIFY_WEBPIXEL_ID && !deletedAt)?.keyValue;
        const hasStoreFrontEnabled = storeConfigurations?.find(({ keyName, deletedAt }) => keyName === StoreConfigurationName.SHOPIFY_STORE_FRONT_TOKEN_ID && !deletedAt)?.keyValue;

        return (
            <>
                <Section>
                    <SubSection>
                        <TitleBox>
                            <Title>{translations.shopify!.storeDataAccessLabel}</Title>
                            <Button
                                variant={'contained'}
                                onClick={() => appDispatch(setFormAction({ type: 'OPEN_STORE_DATA_ACCESS_DIALOG' }))}
                            >
                                {translations.shopify!.manageAccessLabel}
                            </Button>
                        </TitleBox>
                    </SubSection>
                    <SubSection shadow={true}>
                        <ExternalConnectorLabelBox>
                            <ExternalConnectorLabel>
                                {
                                    hasMissingScope.length === 0
                                        ? <Icons.CheckCircleOutlineOutlined color='success' />
                                        : <Icons.ErrorOutlineOutlined color='error' />
                                }
                                {translations.shopify!.accessScopeLabel}
                            </ExternalConnectorLabel>
                            <ExternalConnectorLabel>
                                {
                                    hasWebPixelEnabled
                                        ? <Icons.CheckCircleOutlineOutlined color='success' />
                                        : <Icons.CancelOutlined color='disabled' />
                                }
                                {translations.shopify!.webPixelTrackingLabel}
                            </ExternalConnectorLabel>
                            <ExternalConnectorLabel>
                                {
                                    hasStoreFrontEnabled
                                        ? <Icons.CheckCircleOutlineOutlined color='success' />
                                        : <Icons.CancelOutlined color='disabled' />
                                }
                                {translations.shopify!.storeFrontAccessLabel}
                            </ExternalConnectorLabel>
                            {
                                featurePermissions[FeaturePermissionName.PERSONALIZATION_SHOPIFY_DATA_ACCESS] &&
                                <ExternalConnectorLabel>
                                    {
                                        values?.shopifyElevatedToken?.length > 0
                                            ? <Icons.CheckCircleOutlineOutlined color='success' />
                                            : <Icons.CancelOutlined color='disabled' />
                                    }
                                    {translations.shopify!.personalizationDataAccessLabel}
                                </ExternalConnectorLabel>
                            }
                        </ExternalConnectorLabelBox>
                    </SubSection>
                </Section>
                <Dialog
                    open={formState.openStoreDataAccessDialog}
                    onClose={() => appDispatch(setFormAction({ type: 'CLOSE_STORE_DATA_ACCESS_DIALOG' }))}
                    title={translations.shopify!.newExternalConnector}
                    action={
                        <Button
                            sx={{ m: '20px' }}
                            variant='outlined'
                            onClick={() => appDispatch(setFormAction({ type: 'CLOSE_STORE_DATA_ACCESS_DIALOG' }))}
                        >
                            {translations.shopify!.externalConnectorCloseDialogLabel}
                        </Button>
                    }
                >
                    <>
                        <SubSection shadow={false} checked={false}>
                            <SubSection>
                                <TitleBox>
                                    <Title>
                                        {translations.shopify!.connectLabel}
                                    </Title>
                                </TitleBox>
                            </SubSection>
                        </SubSection>

                        <AccessScope values={values} />
                        <WebPixel values={values} />
                        <StoreFront />
                        <Personalization values={values} />

                        <br></br>

                        <SubSection shadow={false} checked={false}>
                            <SubSection sx={{ m: '0 12px' }}>
                                <Note>
                                    {translations.shopify!.redirectionNote}
                                </Note>
                            </SubSection>
                        </SubSection>
                    </>
                </Dialog>
            </>
        );
    };

export default StoreDataAccess;
