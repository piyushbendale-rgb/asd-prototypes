import React, { useEffect } from 'react';
import { PlatformType } from '@/enums/platform-type';
import Icons from '@/components/ui/common/elements/Icons';
import ImplementationType from '@/enums/implementation-type';
import { StartSiteCopyRequestSchema } from '@/dto/site-copy';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import { ErrorMessage, FormikErrors, FormikTouched, getIn } from 'formik';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { Container, TitleBox, WebsiteInfo, Title, Content, Item, FormControl, AutoCompleteWithChip, Chip, WarningNote } from '@/components/ui/pages/website-settings/copy-site/copy-website/style/WebsiteConfiguration.style';

type ImplementationOption = {
    id: string;
    label: string;
};

const WebsiteConfiguration: React.FC<
    {
        values: StartSiteCopyRequestSchema,
        errors: FormikErrors<StartSiteCopyRequestSchema>,
        touched: FormikTouched<StartSiteCopyRequestSchema>,
        setFieldValue: (
            _field: string,
            _value: any,
            _shouldValidate?: boolean
        ) => Promise<void | FormikErrors<StartSiteCopyRequestSchema>>,
        setFieldTouched: (
            _field: string,
            _isTouched?: boolean,
            _shouldValidate?: boolean
        ) => Promise<void | FormikErrors<StartSiteCopyRequestSchema>>,
    }
> = (
    {
        values,
        errors,
        touched,
        setFieldValue,
        setFieldTouched
    }
) => {
        const { translations } = useTranslation();
        const { siteConfigurations, isCreateNewWebsite, siteConfigurations: { selectedWebsite, supportedClusters } } = useAppSelector((state: RootState) => state.copySiteState);

        useEffect(() => {
            if (!siteConfigurations?.selectedWebsite) return;
            if (!values?.newWebsiteData?.platform) setFieldValue('newWebsiteData.platform', siteConfigurations?.selectedWebsite?.platform ?? '');
            if (!values?.newWebsiteData?.implementationType) setFieldValue('newWebsiteData.implementationType', siteConfigurations?.searchConfigurations?.implementationType?.value ?? '');
            if (!values?.newWebsiteData?.clusters) setFieldValue('newWebsiteData.clusters', siteConfigurations?.clusterDesignations?.clusterIds ?? []);
            setFieldValue('newWebsiteData.currencyCode', siteConfigurations?.selectedWebsite?.currencyCode ?? '');
            setFieldValue('newWebsiteData.domainName', isCreateNewWebsite ? values?.newWebsiteData?.domainName : siteConfigurations?.selectedWebsite?.domainName ?? '');
            setFieldValue('newWebsiteData.industry', siteConfigurations?.selectedWebsite?.industry ?? '');
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [siteConfigurations, setFieldValue, isCreateNewWebsite]);

        const formatImplementationType = (implementationType: string | null = null): string[] => {
            try {
                return implementationType ? JSON.parse(implementationType).filter(Boolean) : [];
            }
            catch (error) {
                return implementationType?.split(',')?.filter(Boolean) || [];
            }
        };

        return (
            <Container>
                <TitleBox>
                    <Typography>{translations.copySite!.websiteConfigTitle}</Typography>
                    <Typography>{translations.copySite!.websiteConfigSubTitle}</Typography>
                </TitleBox>
                <WebsiteInfo>
                    <Title>{translations.copySite!.websiteInfoTitle}</Title>
                    <Content>
                        {isCreateNewWebsite
                            && <>
                                <Item>
                                    <Typography>{translations.copySite!.websiteInfoName}</Typography>
                                    <Typography>{selectedWebsite?.name}
                                    </Typography>
                                </Item>
                                <Item>
                                    <Typography>{translations.copySite!.websiteInfoDomainName}</Typography>
                                    <Typography>{selectedWebsite?.domainName}</Typography>
                                </Item>
                                <Item>
                                    <Typography>{translations.copySite!.websiteInfoCurrency}</Typography>
                                    <Typography>{selectedWebsite?.currencyCode}</Typography>
                                </Item>
                                <Item>
                                    <Typography>{translations.copySite!.websiteInfoIndustry}</Typography>
                                    <Typography>{selectedWebsite?.industry}</Typography>
                                </Item>
                            </>
                        }
                        {!isCreateNewWebsite
                            && <WarningNote>{translations.copySite!.copyWebsiteConfigNote}</WarningNote>
                        }
                    </Content>
                </WebsiteInfo>
                {isCreateNewWebsite
                    && <WebsiteInfo>
                        <Title>{translations.copySite!.websiteConfigurationTitle}</Title>
                        <Content>
                            <FormControl>
                                <label htmlFor={'newWebsiteData.platform'}>
                                    {translations.copySite!.websiteConfigurationPlatform}
                                </label>
                                <Autocomplete
                                    options={Object.entries(PlatformType).map(([key, value]) => ({
                                        id: key,
                                        label: value,
                                    }))}
                                    value={values.newWebsiteData?.platform}
                                    onChange={async (_, value) => {
                                        const fieldValue = value as { label: string; id: string | number; };
                                        await setFieldValue('newWebsiteData.platform', fieldValue?.label ?? '');
                                        if (!fieldValue) {
                                            setFieldTouched('newWebsiteData.platform', true);
                                        }
                                    }}
                                    isOptionEqualToValue={(option, value) => option.label === value.label && option.id === value.id}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            fullWidth
                                            name='newWebsiteData.platform'
                                            size='small'
                                            variant='outlined'
                                            value={values.newWebsiteData?.platform}
                                            error={
                                                Boolean(
                                                    getIn(touched, 'newWebsiteData.platform')
                                                    && getIn(errors, 'newWebsiteData.platform')
                                                )
                                            }
                                            placeholder={translations.copySite!.websiteConfigurationPlatformPlaceholderText}
                                            helperText={<ErrorMessage name={'newWebsiteData.platform'} />}
                                        />
                                    )}
                                />
                            </FormControl>
                            <FormControl>
                                <label htmlFor={'newWebsiteData.implementationType'}>
                                    {translations.copySite!.websiteConfigurationImplementationType}
                                </label>
                                <AutoCompleteWithChip
                                    multiple
                                    size='small'
                                    disableCloseOnSelect
                                    options={Object.entries(ImplementationType).map(([key, value]) => ({
                                        id: key,
                                        label: value,
                                    }))}
                                    value={formatImplementationType(values.newWebsiteData?.implementationType)
                                        .map((val) => ({ id: val, label: val }))}
                                    isOptionEqualToValue={(option, value) => option.label === value.label}
                                    onChange={async (_event, newValue) => {
                                        let updatedValues: ImplementationOption[] = Array.isArray(newValue)
                                            ? (newValue as ImplementationOption[])
                                            : [];

                                        // NOT_INTEGRATED logic
                                        if (
                                            updatedValues.length &&
                                            updatedValues[updatedValues.length - 1].label === ImplementationType.NOT_INTEGRATED
                                        ) {
                                            updatedValues = [updatedValues[updatedValues.length - 1]];
                                        } else {
                                            updatedValues = updatedValues.filter(
                                                (opt) => opt.label !== ImplementationType.NOT_INTEGRATED
                                            );
                                        }

                                        await setFieldValue(
                                            'newWebsiteData.implementationType',
                                            JSON.stringify(updatedValues.map((opt) => opt.label))
                                        );
                                        if (updatedValues.length) {
                                            setFieldTouched('newWebsiteData.implementationType', true);
                                        }
                                    }}
                                    renderTags={(selected, getTagProps) =>
                                        selected.map((option, index) => {
                                            const { key: _key, ...tagProps } = getTagProps({ index });
                                            return (
                                                <Chip
                                                    key={option.id}
                                                    label={option.label}
                                                    {...tagProps}
                                                    deleteIcon={<Icons.Close />}
                                                />
                                            );
                                        })
                                    }
                                    renderOption={(props, option, { selected }) => (
                                        <li {...props}>
                                            <Checkbox
                                                style={{ marginRight: 8 }}
                                                checked={selected}
                                            />
                                            {option.label}
                                        </li>
                                    )}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            fullWidth
                                            variant='outlined'
                                            name='newWebsiteData.implementationType'
                                            placeholder={translations.copySite!.websiteConfigurationImplementationTypePlaceholderText}
                                            error={
                                                Boolean(
                                                    getIn(touched, 'newWebsiteData.implementationType')
                                                    && getIn(errors, 'newWebsiteData.implementationType')
                                                )
                                            }
                                            helperText={<ErrorMessage name='newWebsiteData.implementationType' />}
                                        />
                                    )}
                                />
                            </FormControl>
                            <FormControl>
                                <label htmlFor={'newWebsiteData.clusters'}>
                                    {translations.copySite!.websiteInfoClusters}
                                </label>
                                <AutoCompleteWithChip
                                    multiple
                                    size='small'
                                    disableCloseOnSelect
                                    options={supportedClusters.map((cluster) => ({
                                        id: cluster.id,
                                        label: cluster.name,
                                    }))}
                                    value={supportedClusters
                                        .filter(cluster =>
                                            values.newWebsiteData?.clusters.includes(cluster.id)
                                        )
                                        .map(cluster => ({
                                            id: cluster.id,
                                            label: cluster.name,
                                        }))
                                    }
                                    isOptionEqualToValue={(option, value) => option.label === value.label}
                                    onChange={async (_event, newValue) => {
                                        await setFieldValue(
                                            'newWebsiteData.clusters',
                                            (newValue as { id: string | number }[]).map(item => item.id)
                                        );
                                        if (!Array.isArray(newValue) || newValue.length === 0) {
                                            setFieldTouched('newWebsiteData.clusters', true);
                                        }
                                    }}
                                    renderTags={(selected, getTagProps) =>
                                        selected.map((option, index) => {
                                            const { key: _key, ...tagProps } = getTagProps({ index });
                                            return (
                                                <Chip
                                                    key={option.id}
                                                    label={option.label}
                                                    {...tagProps}
                                                    deleteIcon={<Icons.Close />}
                                                />
                                            );
                                        })
                                    }
                                    renderOption={(props, option, { selected }) => {
                                        return (
                                            <li {...props}>
                                                <Checkbox
                                                    style={{ marginRight: 8 }}
                                                    checked={selected}
                                                />
                                                {option.label}
                                            </li>
                                        );
                                    }}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            fullWidth
                                            name='newWebsiteData.clusters'
                                            variant='outlined'
                                            placeholder={translations.copySite!.websiteConfigurationClustersPlaceholderText}
                                            error={
                                                Boolean(
                                                    getIn(touched, 'newWebsiteData.clusters')
                                                    && getIn(errors, 'newWebsiteData.clusters')
                                                )
                                            }
                                            helperText={<ErrorMessage name='newWebsiteData.clusters' />}
                                        />
                                    )}
                                />
                            </FormControl>
                        </Content>
                    </WebsiteInfo>
                }
            </Container>
        );
    };

export default WebsiteConfiguration;
