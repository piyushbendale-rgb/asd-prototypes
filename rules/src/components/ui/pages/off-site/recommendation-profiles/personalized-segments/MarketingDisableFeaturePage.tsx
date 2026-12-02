import React from 'react';
import { useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import MarketingPage from '@/components/ui/common/marketing-page/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { Container, InfoSection, Content } from '@/components/ui/pages/off-site/recommendation-profiles/personalized-segments/styles/MarketingDisableFeaturePage.styles';

const MarketingDisableFeaturePage = () => {
    const { translations } = useTranslation();
    return <MarketingPage
        headerTitle={translations.marketingAutomation!.marketingPageSegmentsHeaderTitle}
        headerIcon='CampaignOutlined'
    >
        <Container>
            <Content>
                <Typography>{translations.marketingAutomation!.marketingPageSegmentsTitle}</Typography>
                <Box>
                    <Typography>{translations.marketingAutomation!.marketingPageSegmentsSubTitle}</Typography>
                    <Typography>{translations.marketingAutomation!.marketingPageSegmentsSubTitle1}</Typography>
                    <Typography>{translations.marketingAutomation!.marketingPageSegmentsSubTitle2}</Typography>
                    <ReplaceStringKeyword
                        inputText={translations.marketingAutomation!.marketingPageSegmentsContactCustomerSuccessText}
                        searchText='__EmailID__'>
                        <Link
                            href={`mailto:${translations.marketingAutomation!.contactCustomerSuccessEmailID}`}
                            target='_blank'
                            label={translations.marketingAutomation!.contactCustomerSuccessEmailID}
                        />
                    </ReplaceStringKeyword>
                </Box>
            </Content>
            <InfoSection>
                <Box>
                    <Typography>{translations.marketingAutomation!.marketingPageSegmentsInfoSectionTitle}</Typography>
                </Box>
                <Box>
                    <Typography>{translations.marketingAutomation!.marketingPageSegmentsInfoContent01}</Typography>
                    <Typography>{translations.marketingAutomation!.marketingPageSegmentsInfoContent02}</Typography>
                    <Typography>{translations.marketingAutomation!.marketingPageSegmentsInfoContent03}</Typography>
                    <Typography>{translations.marketingAutomation!.marketingPageSegmentsInfoContent04}</Typography>
                </Box>
            </InfoSection>
        </Container>
    </MarketingPage>;
};

export default MarketingDisableFeaturePage;
