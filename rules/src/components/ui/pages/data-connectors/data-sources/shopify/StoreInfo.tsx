import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import { UserRole } from '@/enums/user-roles';
import { ShopifyFormatConfig } from '@/models/ShopifyFormatConfig';
import TextField from '@/components/ui/common/elements/input/TextField';
import FormControl from '@/components/ui/common/elements/form/FormControl';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import { FormikHelpers, FormikValues, FormikTouched, FormikErrors } from 'formik';
import { RootState, useAppSelector, useTranslation, useUserOrgRoles } from '@/store';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { COLLECTION_STATUS_OPTIONS, COLLECTION_STATUS_DEFAULT_VALUE } from '@/components/ui/pages/data-connectors/data-sources/shopify/constants';
import { SubSectionStoreInfo, Section, TitleBox, Title, SubSection, SubTitle, InputLabel, CollapseButton } from '@/components/ui/pages/data-connectors/data-sources/shopify/styles/ShopifyForm.style';

type FormData = Omit<Feed, 'formatConfig'> & {
    formatConfig: ShopifyFormatConfig & {
        metaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>,
        variantMetaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>
    }
};

const StoreInfo: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'],
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        values: FormikValues
    }
> = (
    {
        setFieldValue,
        errors,
        touched,
        values
    }
) => {

        const orgLevelRoles = useUserOrgRoles();
        const { translations } = useTranslation();
        const { shopifyAPIVersions, defaultShopifyAPIVersion } = useAppSelector((state: RootState) => state.shopifyEtlState);
        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const [isManuallyExpanded, setManuallyExpanded] = useState(!isSiteIndexedAlready);

        const hasSectionErrors = Boolean(
            errors.formatConfig?.apiVersion && touched.formatConfig?.apiVersion
        );

        if (hasSectionErrors && !isManuallyExpanded) {
            setManuallyExpanded(true);
        }

        return (
            <Section>
                <SubSectionStoreInfo>
                    <TitleBox>
                        <Title>{translations.shopify!.storeInfoLabel}</Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            disabled={hasSectionErrors}
                            onClick={() => setManuallyExpanded(!isManuallyExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.shopify!.storeInfoDescription}
                    </SubTitle>
                </SubSectionStoreInfo>

                {
                    isManuallyExpanded
                    && <>
                        <SubSection sx={{ width: '387px' }}>
                            <InputLabel>
                                {translations.shopify!.shopifyAdminDomain}
                            </InputLabel>
                            <TextField
                                fullWidth
                                size='small'
                                variant='outlined'
                                value={values.username}
                                disabled={!([UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].some((role) => orgLevelRoles?.includes(role)) ?? false)}
                            />
                        </SubSection>

                        <SubSection>
                            <InputLabel>
                                {translations.shopify!.shopifyAPIVersion}
                            </InputLabel>
                            <FormControl sx={{ width: '387px' }}>
                                <StandardSelect
                                    size='small'
                                    displayEmpty
                                    variant='outlined'
                                    name='formatConfig.apiVersion'
                                    value={values.formatConfig.apiVersion || defaultShopifyAPIVersion}
                                    error={touched.formatConfig?.apiVersion && Boolean(errors?.formatConfig?.apiVersion ?? false)}
                                    onChange={(event: any) => setFieldValue('formatConfig.apiVersion', event.target.value)}
                                >
                                    {shopifyAPIVersions?.map((version, index: number) => (
                                        <MenuItem key={index} value={version}>
                                            {version}
                                        </MenuItem>
                                    ))}
                                </StandardSelect>
                            </FormControl>
                        </SubSection>

                        {values?.name === 'Collection' && (
                            <SubSection>
                                <InputLabel>
                                    {translations.shopify!.collectionStatusDropdownLabel}
                                </InputLabel>

                                <FormControl sx={{ width: '387px' }}>
                                    <StandardSelect
                                        size='small'
                                        displayEmpty
                                        variant='outlined'
                                        name='formatConfig.collectionStatus'
                                        value={values.formatConfig.collectionStatus || COLLECTION_STATUS_DEFAULT_VALUE}
                                        onChange={(event: any) => setFieldValue('formatConfig.collectionStatus', event.target.value)}
                                    >
                                        {Object.entries(COLLECTION_STATUS_OPTIONS).map(
                                            ([value, label]) => (
                                                <MenuItem key={value} value={value}>
                                                    {label}
                                                </MenuItem>
                                            )
                                        )}
                                    </StandardSelect>
                                </FormControl>
                            </SubSection>
                        )}
                    </>
                }
            </Section>
        );
    };

export default StoreInfo;
