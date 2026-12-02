import React from 'react';
import { useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import MarketingPage from '@/components/ui/common/marketing-page/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { Container, InfoSection, Content } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/styles/MarketingDisableFeaturePage.styles';

const MarketingDisableFeaturePage: React.FC = () => {
    const { translations } = useTranslation();

    return <MarketingPage
        headerTitle={translations.marketingAutomation!.marketingPageMessagingHeaderTitle}
        headerIcon='CampaignOutlined'
    >
        <Container>
            <Content>
                <Typography>{translations.marketingAutomation!.marketingPageMessagingTitle}</Typography>
                <Box>
                    <Typography>{translations.marketingAutomation!.marketingPageMessagingSubTitle}</Typography>
                    <Typography>{translations.marketingAutomation!.marketingPageMessagingSubTitle1}</Typography>
                    <Typography>{translations.marketingAutomation!.marketingPageMessagingSubTitle2}</Typography>
                    <ReplaceStringKeyword
                        inputText={translations.marketingAutomation!.marketingPageMessagingContactCustomerSuccessText}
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
                    <Typography>{translations.marketingAutomation!.marketingPageMessagingInfoSectionTitle}</Typography>
                </Box>
                <Box>
                    <Typography>{translations.marketingAutomation!.marketingPageMessagingInfoContent01}</Typography>
                    <Typography>{translations.marketingAutomation!.marketingPageMessagingInfoContent02}</Typography>
                    <Typography>{translations.marketingAutomation!.marketingPageMessagingInfoContent03}</Typography>
                </Box>
            </InfoSection>
        </Container>
    </MarketingPage>;
};

export default MarketingDisableFeaturePage;
