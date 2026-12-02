import { useState } from 'react';
import moment from 'moment-timezone';
import { Feed } from '@/models/Feeds';
import { FeedNameType } from '@/enums/feed-name-type';
import Icons from '@/components/ui/common/elements/Icons';
import { FeedStreamingMode } from '@/enums/streaming-mode';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import FormControl from '@/components/ui/common/elements/form/FormControl';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { AdobeCommerceFormatConfig } from '@/models/AdobeCommerceFormatConfig';
import { checkAndUpdateVersionAction } from '@/store/adobe-commerce-etl/action';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import CustomCircleLoader from '@/components/ui/common/custom-circle-loader/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { FormikHelpers, FormikValues, FormikTouched, FormikErrors, ErrorMessage } from 'formik';
import VariantSettings from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/VariantSettings';
import MinimumSyncPercentage from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/MinimumSyncPercentage';
import { Section, TitleBox, Title, CollapseButton, SubTitle, SubSection, InputLabel, Wrapper } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/styles/AdminSettings.style';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: AdobeCommerceFormatConfig };

const AdminSettings: React.FC<
    {
        values: FormikValues;
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
        initialValues: FormikValues;
    }
> = (
    {
        values,
        errors,
        touched,
        setFieldValue,
        initialValues,
    }
) => {

        const appDispatch = useAppDispatch();
        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const { adobeCommerceEtlCircularLoading } = useAppSelector((state: RootState) => state.adobeCommerceEtlState);
        const [isManuallyExpanded, setManuallyExpanded] = useState(!isSiteIndexedAlready);

        const hasSectionErrors = Boolean(
            errors.allowedIndexRetryCount && touched.allowedIndexRetryCount
        );

        if (hasSectionErrors && !isManuallyExpanded) {
            setManuallyExpanded(true);
        }

        const { translations } = useTranslation();

        return (
            <Section isDisabled={values.streamingMode === FeedStreamingMode.WEBHOOK}>
                <SubSection>
                    <TitleBox>
                        <Title>{translations.adobeCommerce!.adminSettingsLabel}
                            {
                                values.streamingMode === FeedStreamingMode.WEBHOOK
                                && <Tooltip
                                    title={translations.adobeCommerce!.disableFeatureTooltip}
                                    placement='top'
                                >
                                    <span><Icons.InfoOutlined /></span>
                                </Tooltip>
                            }
                        </Title>
                        <Icons.LockOutlined style={{ color: '#BF360C' }} /> {/*TODO: color not in palette */}
                        <CollapseButton
                            icon={'CompressOutlined'}
                            disabled={hasSectionErrors}
                            onClick={() => setManuallyExpanded(!isManuallyExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.adobeCommerce!.adminSettingsDescription}
                    </SubTitle>
                </SubSection>
                <Wrapper isDisabled={values.streamingMode === FeedStreamingMode.WEBHOOK}>
                    {
                        isManuallyExpanded
                        && <>
                            <SubSection>
                                <InputLabel>
                                    {translations.adobeCommerce!.selectFeedTypeLabel}
                                </InputLabel>
                                <FormControl sx={{ width: '60%' }}>
                                    <StandardSelect
                                        fullWidth
                                        name='name'
                                        size='small'
                                        displayEmpty
                                        variant='outlined'
                                        value={values.name}
                                        error={touched.name && Boolean(errors?.name ?? false)}
                                        onChange={(event: any) => setFieldValue('name', event.target.value)}
                                    >

                                        <MenuItem key={0} value={FeedNameType.CATALOG}>
                                            {translations.adobeCommerce?.[`feedType-${FeedNameType.CATALOG}`]}
                                        </MenuItem>
                                    </StandardSelect>
                                </FormControl>
                            </SubSection>

                            <SubSection shadow={true}>
                                <SubSection sx={{ m: '8px' }}>
                                    <InputLabel>
                                        {translations.adobeCommerce!.minimumSyncPercentage}
                                    </InputLabel>
                                    <MinimumSyncPercentage />
                                </SubSection>
                            </SubSection>

                            <SubSection shadow={true}>
                                <SubSection sx={{ margin: '8px' }}>
                                    <TitleBox>
                                        <Title>
                                            {translations.adobeCommerce!.parentId}
                                        </Title>
                                    </TitleBox>
                                    <FormControl sx={{ width: '387px' }}>
                                        <TextField
                                            size='small'
                                            id='formatConfig.parentIdSourceFieldName'
                                            name='formatConfig.parentIdSourceFieldName'
                                            variant='outlined'
                                            value={values.formatConfig.parentIdSourceFieldName}
                                            onChange={(event) => setFieldValue('formatConfig.parentIdSourceFieldName', event.target.value)}
                                            error={(errors.formatConfig?.['parentIdSourceFieldName'] && touched.formatConfig?.['parentIdSourceFieldName']) || false}
                                            helperText={<ErrorMessage name='formatConfig.parentIdSourceFieldName' />}
                                        />
                                    </FormControl>
                                </SubSection>
                            </SubSection>

                            <SubSection shadow={true}>
                                <SubSection sx={{ margin: '8px' }}>
                                    <TitleBox>
                                        <Title>{translations.adobeCommerce!.indexErrorLimitsLabel}</Title>
                                    </TitleBox>
                                    <Box>
                                        <InputLabel>
                                            {translations.adobeCommerce!.maximumRetryAttempts}
                                        </InputLabel>
                                        <FormControl sx={{ width: '387px' }}>
                                            <TextField
                                                size='small'
                                                id='allowedIndexRetryCount'
                                                name='allowedIndexRetryCount'
                                                variant='outlined'
                                                value={values.allowedIndexRetryCount}
                                                onBlur={(event) => {
                                                    if (Number(event.target.value) < 5) {
                                                        setFieldValue('allowedIndexRetryCount', 5);
                                                    }
                                                }}
                                                onChange={(event) => setFieldValue('allowedIndexRetryCount', event.target.value)}
                                                error={(errors?.['allowedIndexRetryCount'] && touched?.['allowedIndexRetryCount']) || false}
                                                helperText={<ErrorMessage name='allowedIndexRetryCount' />}
                                            />
                                            <InputLabel>
                                                {translations.adobeCommerce!.retryAttemptsLabel}
                                            </InputLabel>
                                        </FormControl>
                                    </Box>
                                </SubSection>
                            </SubSection>

                            <VariantSettings
                                errors={errors}
                                touched={touched}
                                values={values}
                                initialValues={initialValues}
                                setFieldValue={setFieldValue}
                            />

                            <SubSection>
                                <CustomCircleLoader isLoading={adobeCommerceEtlCircularLoading} />
                                <Title>
                                    {translations.adobeCommerce!.versionDetails}
                                </Title>
                                <SubTitle>
                                    {translations.adobeCommerce!.baseUrl}:
                                    &nbsp; {values.formatConfig.baseUrl}
                                </SubTitle>
                                <SubTitle>
                                    {translations.adobeCommerce!.extensionStatus}:
                                    &nbsp;
                                    {translations.adobeCommerce![`extensionStatus-${values.formatConfig.extensionStatus}`]}
                                </SubTitle>
                                <SubTitle>
                                    {translations.adobeCommerce!.extensionVersion}:
                                    &nbsp;
                                    {values.formatConfig.extensionVersion}
                                    &nbsp;
                                    <Tooltip
                                        title={`${translations.adobeCommerce!.extensionLatestVersion} - ${values.formatConfig.extensionLatestVersion}`}
                                        placement='top-end'
                                    >
                                        <Icons.InfoOutlined sx={{ fontSize: '16px' }} />
                                    </Tooltip>
                                </SubTitle>
                                <SubTitle>
                                    {translations.adobeCommerce!.extensionMagentoVersion}:
                                    &nbsp;
                                    {values.formatConfig.extensionMagentoVersion}
                                </SubTitle>
                                <SubTitle>
                                    {translations.adobeCommerce!.extensionVersionCheckedAt}:
                                    &nbsp;
                                    {moment.unix(values.formatConfig.extensionVersionCheckedAt || Math.floor(Date.now() / 1000))
                                        .tz('UTC').format('DD/MM/YYYY hh:mm a [UTC]')}
                                </SubTitle>
                                <SubTitle>
                                    {translations.adobeCommerce!.deploymentStatus}:
                                    &nbsp;
                                    {values.formatConfig.deploymentStatus}
                                </SubTitle>
                                <Button
                                    sx={{ mt: 1 }}
                                    variant='contained'
                                    onClick={() => appDispatch(checkAndUpdateVersionAction())}
                                >
                                    {translations.adobeCommerce!.checkVersion}
                                </Button>
                            </SubSection>
                        </>
                    }
                </Wrapper>
            </Section>
        );
    };

export default AdminSettings;
