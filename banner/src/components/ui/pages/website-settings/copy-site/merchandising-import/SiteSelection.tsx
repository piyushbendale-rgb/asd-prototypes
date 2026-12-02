import React from 'react';
import FormControl from '@mui/material/FormControl';
import { getWindowItem } from '@/store/windowStore';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { ErrorMessage, FormikErrors, FormikTouched } from 'formik';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ListItem from '@/components/ui/common/elements/data-display/List/ListItem';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { ImportMerchOrPersonalizationDataRequestSchema } from '@/dto/import-merch-data';
import ListItemText from '@/components/ui/common/elements/data-display/List/ListItemText';
import { Container, TitleBox, Wrapper, Card, TitleCard, Option, LabelBox, IdBox, SkeletonBox, MigrationStepInfo, InfoTitle, List } from '@/components/ui/pages/website-settings/copy-site/merchandising-import/style/SiteSelection.style';

const SiteSelection: React.FC<
    {
        values: ImportMerchOrPersonalizationDataRequestSchema,
        errors: FormikErrors<ImportMerchOrPersonalizationDataRequestSchema>,
        touched: FormikTouched<ImportMerchOrPersonalizationDataRequestSchema>,
        setFieldValue: (
            _field: string,
            _value: any,
            _shouldValidate?: boolean
        ) => Promise<void | FormikErrors<ImportMerchOrPersonalizationDataRequestSchema>>,
        setFieldTouched: (
            _field: string,
            _isTouched?: boolean,
            _shouldValidate?: boolean
        ) => Promise<void | FormikErrors<ImportMerchOrPersonalizationDataRequestSchema>>,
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
        const websitesMapBySiteId = getWindowItem('websitesMapBySiteId');
        const copySiteSSWebsiteList = getWindowItem('copySiteSSWebsiteList') || [];
        const { websites } = useAppSelector((state: RootState) => state.websitesState);
        const { isSearchSpringWebsiteListLoading } = useAppSelector((state: RootState) => state.copySiteState);

        return (
            <Container>
                <TitleBox>
                    <Typography>{translations.copySite!.siteSelectionTitle}</Typography>
                    <Typography>{translations.copySite!.siteSelectionSubTitle}</Typography>
                </TitleBox>
                <MigrationStepInfo>
                    <InfoTitle>
                        {translations.copySite!.importMerchandisingInfoTitle}
                    </InfoTitle>
                    <Typography>{translations.copySite!.importMerchandisingInfoPoint1}</Typography>
                    <List>
                        {[
                            translations.copySite!.importMerchandisingInfoPoint2,
                            translations.copySite!.importMerchandisingInfoPoint3
                        ].map((text) => (
                            <ListItem key={text}>
                                <ListItemText primary={text} />
                            </ListItem>
                        ))}
                    </List>
                </MigrationStepInfo>
                <Wrapper>
                    <Card>
                        <TitleCard>
                            <Typography>{translations.copySite!.sourceWebsiteTitle}</Typography>
                            <Typography>{translations.copySite!.sourceWebsiteSubTitle}</Typography>
                        </TitleCard>
                        <Box>
                            <FormControl>
                                {isSearchSpringWebsiteListLoading
                                    ? <SkeletonBox>
                                        <Skeleton></Skeleton>
                                    </SkeletonBox>
                                    : <Autocomplete
                                        id='searchspringSiteId'
                                        options={copySiteSSWebsiteList.map((site) => ({
                                            label: site.name || site.domainName,
                                            id: `${site.id} | ${site.siteId}`,
                                            value: site.siteId,
                                        }))}
                                        value={
                                            values.searchspringSiteId
                                                ? (() => {
                                                    const selectedSite = copySiteSSWebsiteList.find(
                                                        (site) => site.siteId === values.searchspringSiteId
                                                    );
                                                    return selectedSite
                                                        ? {
                                                            label: `${selectedSite?.name ?? ''} - (${selectedSite.id})`,
                                                            id: `${selectedSite.id} | ${selectedSite.siteId}`,
                                                        }
                                                        : null;
                                                })()
                                                : null
                                        }
                                        onChange={async (_, value) => {
                                            const fieldValue = value as { label: string; id: string | number; value: string };
                                            await setFieldValue('searchspringSiteId', fieldValue?.value ?? '',);
                                            if (!fieldValue) {
                                                setFieldTouched('searchspringSiteId', true);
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
                                        isOptionEqualToValue={(option, value) => option.label === value.label && option.id === value.id}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                size='small'
                                                variant='outlined'
                                                fullWidth
                                                name='sourceSiteId'
                                                value={values.searchspringSiteId}
                                                error={touched.searchspringSiteId && Boolean(errors?.searchspringSiteId ?? false)}
                                                placeholder={translations.copySite!.sourceWebsitePlaceholderText}
                                                helperText={<ErrorMessage name={'searchspringSiteId'} />}
                                            />
                                        )}
                                    />
                                }
                            </FormControl>
                        </Box>
                    </Card>
                    <Box><Icons.ArrowForwardOutlined /></Box>
                    <Card>
                        <TitleCard>
                            <Typography>{translations.copySite!.destinationWebsiteTitle}</Typography>
                            <Typography>{translations.copySite!.destinationWebsiteSubTitleMerch}</Typography>
                        </TitleCard>
                        <Box>
                            <FormControl>
                                <Autocomplete
                                    id='athosSiteId'
                                    options={websites
                                        .map((siteId) => ({
                                            label: websitesMapBySiteId?.[siteId]?.name ?? '',
                                            id: (websitesMapBySiteId?.[siteId]?.id ?? 0) + ' | ' + siteId,
                                            value: siteId
                                        }))}
                                    value={values.athosSiteId
                                        ? {
                                            label: `${websitesMapBySiteId?.[values.athosSiteId]?.name ?? ''} - (${websitesMapBySiteId?.[values.athosSiteId]?.id ?? 0})`,
                                            id: `${websitesMapBySiteId?.[values.athosSiteId]?.id ?? 0} | ${values.athosSiteId}`,
                                        }
                                        : null}
                                    onChange={async (_, value) => {
                                        const fieldValue = value as { label: string; id: string | number; value: string };
                                        await setFieldValue('athosSiteId', fieldValue?.value ?? '');
                                        if (!fieldValue) {
                                            setFieldTouched('athosSiteId', true);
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
                                            name='athosSiteId'
                                            value={values.athosSiteId}
                                            error={touched.athosSiteId && Boolean(errors?.athosSiteId ?? false)}
                                            placeholder={translations.copySite!.destinationWebsitePlaceholderText}
                                            helperText={<ErrorMessage name={'athosSiteId'} />}
                                        />
                                    )}
                                />
                            </FormControl>
                        </Box>
                    </Card>
                </Wrapper>
            </Container>
        );
    };

export default SiteSelection;

