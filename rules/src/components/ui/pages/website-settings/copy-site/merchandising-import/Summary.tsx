import React from 'react';
import { useTranslation } from '@/store';
import { getWindowItem } from '@/store/windowStore';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { ImportMerchOrPersonalizationDataRequestSchema } from '@/dto/import-merch-data';
import { Container, TitleBox, Wrapper, Title, SiteContent, SiteDetail, SiteItem } from '@/components/ui/pages/website-settings/copy-site/migrate-website/style/Summary.style';

const Summary: React.FC<
    {
        values: ImportMerchOrPersonalizationDataRequestSchema
    }
> = (
    {
        values
    }
) => {
        const { translations } = useTranslation();
        const websitesMapBySiteId = getWindowItem('websitesMapBySiteId');
        const copySiteSSWebsiteList = getWindowItem('copySiteSSWebsiteList') || [];
        const selectedSSWebsite = values.searchspringSiteId
            ? copySiteSSWebsiteList.find(
                (site) => site.siteId === values.searchspringSiteId
            )
            : null;
            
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
                            <Typography>{translations.copySite!.operationTypeMerchandising}</Typography>
                        </SiteItem>
                        <SiteDetail>
                            <Box>
                                <Typography>{translations.copySite!.sourceSiteTitle}</Typography>
                                <Typography>
                                    {selectedSSWebsite
                                        ? `${selectedSSWebsite.name ?? ''} - (${selectedSSWebsite.id})`
                                        : ''}
                                </Typography>
                            </Box>
                            <Box><Icons.ArrowForwardOutlined /></Box>
                            <Box>
                                <Typography>{translations.copySite!.destinationSiteTitle}</Typography>
                                <Typography>
                                    {(values.athosSiteId
                                        && websitesMapBySiteId)
                                        ? `${websitesMapBySiteId[values.athosSiteId]?.name ?? ''} - (${websitesMapBySiteId[values.athosSiteId]?.id})`
                                        : ''}
                                </Typography>
                            </Box>
                        </SiteDetail>
                    </SiteContent>
                </Wrapper>
            </Container>
        );
    };

export default Summary;
