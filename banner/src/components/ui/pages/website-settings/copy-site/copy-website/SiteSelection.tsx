import React, { ChangeEvent } from 'react';
import FormControl from '@mui/material/FormControl';
import { getWindowItem } from '@/store/windowStore';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { StartSiteCopyRequestSchema } from '@/dto/site-copy';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { ErrorMessage, FormikErrors, FormikTouched, getIn } from 'formik';
import Typography from '@/components/ui/common/elements/layout/Typography';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { getCopyOrMigrateWebsiteInfoAction, setIsCreateNewWebsiteAction } from '@/store/copy-site/action';
import { Container, TitleBox, Wrapper, Card, TitleCard, CreateBlock, LabelBox, IdBox, Option } from '@/components/ui/pages/website-settings/copy-site/copy-website/style/SiteSelection.style';

const SiteSelection: React.FC<
    {
        values: StartSiteCopyRequestSchema,
        errors: FormikErrors<StartSiteCopyRequestSchema>,
        touched: FormikTouched<StartSiteCopyRequestSchema>,
        handleChange: (_event: ChangeEvent<HTMLInputElement>) => void;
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
        handleChange,
        setFieldValue,
        setFieldTouched
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const websitesMapBySiteId = getWindowItem('websitesMapBySiteId');
        const { websites } = useAppSelector((state: RootState) => state.websitesState);
        const { isCreateNewWebsite } = useAppSelector((state: RootState) => state.copySiteState);

        const getWebsiteInfo = async (siteID: string) => {
            try {
                await appDispatch(getCopyOrMigrateWebsiteInfoAction(siteID));
            } catch (error) {
                // Todo: need to updated
            }
        };

        return (
            <Container>
                <TitleBox>
                    <Typography>{translations.copySite!.siteSelectionTitle}</Typography>
                    <Typography>{translations.copySite!.siteSelectionSubTitle}</Typography>
                </TitleBox>
                <Wrapper>
                    <Card>
                        <TitleCard>
                            <Typography>{translations.copySite!.sourceWebsiteTitle}</Typography>
                            <Typography>{translations.copySite!.sourceWebsiteSubTitle}</Typography>
                        </TitleCard>
                        <Box>
                            <FormControl>
                                <Autocomplete
                                    id='sourceSiteId'
                                    options={websites
                                        .map((siteId) => ({
                                            label: websitesMapBySiteId?.[siteId]?.name ?? '',
                                            id: (websitesMapBySiteId?.[siteId]?.id ?? 0) + ' | ' + siteId,
                                            value: siteId
                                        }))}
                                    value={values.sourceSiteId
                                        ? {
                                            label: `${websitesMapBySiteId?.[values.sourceSiteId]?.name ?? ''} - (${websitesMapBySiteId?.[values.sourceSiteId]?.id ?? 0})`,
                                            id: `${websitesMapBySiteId?.[values.sourceSiteId]?.id ?? 0} | ${values.sourceSiteId}`,
                                        }
                                        : null}
                                    onChange={async (_, value) => {
                                        const fieldValue = value as { label: string; id: string | number; value: string };
                                        await setFieldValue('sourceSiteId', fieldValue?.value ?? '',);
                                        if (!fieldValue) {
                                            setFieldTouched('sourceSiteId', true);
                                            return;
                                        }
                                        await getWebsiteInfo(fieldValue?.value);
                                    }}
                                    renderOption={(props, option) => (
                                        <Option {...props}>
                                            <LabelBox>{option.label}</LabelBox>
                                            <IdBox>{option.id.toString()}</IdBox>
                                        </Option>
                                    )}
                                    filterOptions={(options, state) => {
                                        const keyword = state.inputValue.toLowerCase().trim();
                                        return options.filter(
                                            (option) =>
                                                option.label.toLowerCase().includes(keyword)
                                                || option.id.toString().toLowerCase().includes(keyword)
                                                || option.otherValue?.toLowerCase().includes(keyword)
                                        );
                                    }}
                                    isOptionEqualToValue={(option, value) => option.label === value.label && option.id === value.id}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            size='small'
                                            variant='outlined'
                                            fullWidth
                                            name='sourceSiteId'
                                            value={values.sourceSiteId}
                                            error={touched.sourceSiteId && Boolean(errors?.sourceSiteId ?? false)}
                                            placeholder={translations.copySite!.sourceWebsitePlaceholderText}
                                            helperText={<ErrorMessage name={'sourceSiteId'} />}
                                        />
                                    )}
                                />
                            </FormControl>
                        </Box>
                    </Card>
                    <Box><Icons.ArrowForwardOutlined /></Box>
                    <Card>
                        <TitleCard>
                            <Typography>{translations.copySite!.destinationWebsiteTitle}</Typography>
                            <Typography>{translations.copySite!.destinationWebsiteSubTitle}</Typography>
                        </TitleCard>
                        <Box>
                            <FormControl>
                                <Autocomplete
                                    id='targetSiteId'
                                    disabled={isCreateNewWebsite}
                                    options={websites
                                        .filter((siteId) => siteId !== values.sourceSiteId)
                                        .map((siteId) => ({
                                            label: websitesMapBySiteId?.[siteId]?.name ?? '',
                                            id: (websitesMapBySiteId?.[siteId]?.id ?? 0) + ' | ' + siteId,
                                            value: siteId
                                        }))}
                                    value={values.targetSiteId
                                        ? {
                                            label: `${websitesMapBySiteId?.[values.targetSiteId]?.name ?? 0} - (${websitesMapBySiteId?.[values.targetSiteId]?.id ?? 0})`,
                                            id: `${websitesMapBySiteId?.[values.targetSiteId]?.id ?? 0} | ${values.targetSiteId}`,
                                        }
                                        : null}
                                    onChange={async (_, value) => {
                                        const fieldValue = value as { label: string; id: string | number; value: string };
                                        await setFieldValue('targetSiteId', fieldValue?.value ?? '');
                                        if (!fieldValue) {
                                            setFieldTouched('targetSiteId', true);
                                        }
                                    }}
                                    renderOption={(props, option) => (
                                        <Option {...props}>
                                            <LabelBox>{option.label}</LabelBox>
                                            <IdBox>{option.id.toString()}</IdBox>
                                        </Option>
                                    )}
                                    filterOptions={(options, state) => {
                                        const keyword = state.inputValue.toLowerCase().trim();
                                        return options.filter(
                                            (option) =>
                                                option.label.toLowerCase().includes(keyword)
                                                || option.id.toString().toLowerCase().includes(keyword)
                                                || option.otherValue?.toLowerCase().includes(keyword)
                                        );
                                    }}
                                    isOptionEqualToValue={(option, value) => option.id === value.id}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            size='small'
                                            variant='outlined'
                                            fullWidth
                                            name='targetSiteId'
                                            value={values.targetSiteId}
                                            error={touched.targetSiteId && Boolean(errors?.targetSiteId ?? false)}
                                            placeholder={translations.copySite!.destinationWebsitePlaceholderText}
                                            helperText={
                                                isCreateNewWebsite
                                                    ? <Box sx={{ height: '20px' }}></Box>
                                                    : <ErrorMessage name='targetSiteId' />
                                            }
                                        />
                                    )}
                                />
                            </FormControl>
                            <CreateBlock>
                                <Button
                                    variant='text'
                                    disabled={isCreateNewWebsite}
                                    startIcon={<Icons.Add />}
                                    onClick={() => {
                                        appDispatch(setIsCreateNewWebsiteAction(true));
                                        setFieldValue('targetSiteId', '');
                                        setFieldValue('newWebsiteData.domainName', '');
                                    }}
                                >
                                    {translations.copySite!.copySiteCreateNewButton}
                                </Button>
                                {isCreateNewWebsite
                                    && <Box>
                                        <IconButton onClick={() => {
                                            appDispatch(setIsCreateNewWebsiteAction(false));
                                        }}>
                                            <Icons.Close />
                                        </IconButton>
                                    </Box>}
                            </CreateBlock>
                            {isCreateNewWebsite
                                && <FormControl>
                                    <TextField
                                        size='small'
                                        variant='outlined'
                                        name='newWebsiteData.domainName'
                                        value={values.newWebsiteData?.domainName}
                                        placeholder={translations.copySite!.destinationWebsiteCreateNewPlaceholderText}
                                        onChange={async (e: React.ChangeEvent<HTMLInputElement>) => {
                                            handleChange(e);
                                        }}
                                        error={
                                            Boolean(
                                                getIn(touched, 'newWebsiteData.domainName')
                                                && getIn(errors, 'newWebsiteData.domainName')
                                            )
                                        }
                                        helperText={<ErrorMessage name='newWebsiteData.domainName' />}
                                    />
                                </FormControl>
                            }
                        </Box>
                    </Card>
                </Wrapper>
            </Container>
        );
    };

export default SiteSelection;

