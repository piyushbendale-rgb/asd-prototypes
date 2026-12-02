import React from 'react';
import { getWindowItem } from '@/store/windowStore';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { StartSiteCopyRequestSchema } from '@/dto/site-copy';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { COPY_WEBSITE_SECTIONS } from '@/components/ui/pages/website-settings/copy-site/copy-website/constants';
import { Container, TitleBox, Wrapper, Title, TitleSub, Content, SiteContent, SiteDetail, SiteItem, Item, Card, CardItem, TitleCard, SubSection, WarningNote } from '@/components/ui/pages/website-settings/copy-site/copy-website/style/Summary.style';

const Summary: React.FC<
    {
        values: StartSiteCopyRequestSchema
    }
> = (
    {
        values
    }
) => {
        const { translations } = useTranslation();
        const websitesMapBySiteId = getWindowItem('websitesMapBySiteId');
        const { isCreateNewWebsite, siteConfigurations: { selectedWebsite, supportedClusters } } = useAppSelector((state: RootState) => state.copySiteState);

        const formatImplementationType = (implementationType: string | null = null): string => {
            try {
                return implementationType !== null ? JSON.parse(implementationType).filter(Boolean).join(',') : '';
            }
            catch (error) {
                return implementationType?.split(',')?.filter(Boolean).join(',') || '';
            }
        };

        return (
            <Container>
                <TitleBox>
                    <Typography>{translations.copySite!.summaryTitle}</Typography>
                    <Typography>{translations.copySite!.summarySubTitle}</Typography>
                </TitleBox>
                <Wrapper>
                    <Title>{translations.copySite!.operationTitle}</Title>
                    <SiteContent>
                        <SiteItem>
                            <Typography>{translations.copySite!.operationTypeText}</Typography>
                            <Typography>{translations.copySite!.operationTypeCopy}</Typography>
                        </SiteItem>
                        <SiteDetail>
                            <Box>
                                <Typography>{translations.copySite!.sourceSiteTitle}</Typography>
                                <Typography>
                                    {selectedWebsite
                                        ? `${selectedWebsite?.name ?? ''} - (${selectedWebsite?.id})`
                                        : ''}
                                </Typography>
                            </Box>
                            <Box><Icons.ArrowForwardOutlined /></Box>
                            <Box>
                                <Typography>{translations.copySite!.destinationSiteTitle}</Typography>
                                <Typography>
                                    {(values.targetSiteId
                                        && websitesMapBySiteId)
                                        ? `${websitesMapBySiteId[values.targetSiteId]?.name ?? ''} - (${websitesMapBySiteId[values.targetSiteId]?.id})`
                                        : values?.newWebsiteData?.domainName}
                                </Typography>
                            </Box>
                        </SiteDetail>
                    </SiteContent>
                </Wrapper>
                <Wrapper>
                    <Title>{translations.copySite!.websiteInfoTitle}</Title>
                    <Content>
                        {isCreateNewWebsite
                            && <>
                                <Item>
                                    <Typography>{translations.copySite!.websiteInfoName}</Typography>
                                    <Typography>{selectedWebsite?.name}</Typography>
                                </Item>
                                <Item>
                                    <Typography>{translations.copySite!.websiteInfoDomainName}</Typography>
                                    <Typography>{selectedWebsite?.domainName}</Typography>
                                </Item>
                                <Item>
                                    <Typography>{translations.copySite!.websiteInfoPriorityType}</Typography>
                                    <Typography>{selectedWebsite?.priorityType}</Typography>
                                </Item>
                                <Item>
                                    <Typography>{translations.copySite!.websiteInfoCurrency}</Typography>
                                    <Typography>{selectedWebsite?.currencyCode}</Typography>
                                </Item>
                                <Item>
                                    <Typography>{translations.copySite!.websiteInfoIndustry}</Typography>
                                    <Typography>{selectedWebsite?.industry}</Typography>
                                </Item>
                                <Item>
                                    <Typography>{translations.copySite!.websiteInfoImplementationType}</Typography>
                                    <Typography>{formatImplementationType(values.newWebsiteData?.implementationType)}</Typography>
                                </Item>
                                <Item>
                                    <Typography>{translations.copySite!.websiteInfoPlatform}</Typography>
                                    <Typography>{values.newWebsiteData?.platform ?? '-'}</Typography>
                                </Item>
                                <Item>
                                    <Typography>{translations.copySite!.websiteInfoClusters}</Typography>
                                    <Typography>{supportedClusters
                                        .filter((cluster) => values.newWebsiteData?.clusters.includes(cluster.id))
                                        .map((cluster) => cluster.name)}</Typography>
                                </Item>
                            </>}
                        {!isCreateNewWebsite
                            && <WarningNote>{translations.copySite!.copyWebsiteConfigNote}</WarningNote>
                        }
                    </Content>
                </Wrapper>

                <Wrapper>
                    <TitleSub>
                        <Typography>{translations.copySite!.solutionConfigTitle}</Typography>
                        <Typography>{translations.copySite!.sourceSiteInfoTitle}</Typography>
                    </TitleSub>
                    {COPY_WEBSITE_SECTIONS.map(section => (
                        <Card key={section.category}>
                            <TitleCard>{translations.copySite![`copyWebsiteOptionCategoryName-${section.category as keyof typeof translations.copySite}`]}</TitleCard>
                            <SubSection>
                                {section.options.map(option => {
                                    const isSelected = values.copyFeatures.includes(option);

                                    return (
                                        <CardItem key={option} isSelected={isSelected}>
                                            {isSelected
                                                ? <Icons.CheckCircleOutlined />
                                                : <Icons.CancelOutlined />}
                                            <Typography>{translations.copySite![`copyWebsiteOption-${option as keyof typeof translations.copySite}`]}</Typography>
                                        </CardItem>
                                    );
                                })}
                            </SubSection>
                        </Card>
                    ))}
                </Wrapper>
            </Container>
        );
    };

export default Summary;
