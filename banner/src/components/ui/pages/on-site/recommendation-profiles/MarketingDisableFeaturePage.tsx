import React from 'react';
import { useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import MarketingPage from '@/components/ui/common/marketing-page/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { Container, InfoSection, Content } from '@/components/ui/pages/on-site/recommendation-profiles/styles/MarketingDisableFeaturePage.style';

const MarketingDisableFeaturePage = () => {
    const { translations } = useTranslation();
    return <MarketingPage
        headerTitle={translations.recommendationProfiles!.marketingPageHeaderTitle}
        headerIcon='AccountCircleOutlined'
    >
        <Container>
            <Content>
                <Typography>{translations.recommendationProfiles!.marketingPageTitle}</Typography>
                <Box>
                    <Typography>{translations.recommendationProfiles!.marketingPageSubTitle}</Typography>
                    <Typography>{translations.recommendationProfiles!.marketingPageSubTitle1}</Typography>
                    <ReplaceStringKeyword
                        inputText={translations.recommendationProfiles!.ContactCustomerSuccessText}
                        searchText='__EmailID__'>
                        <Link
                            href={`mailto:${translations.recommendationProfiles!.contactCustomerSuccessEmailID}`}
                            target='_blank'
                            label={translations.recommendationProfiles!.contactCustomerSuccessEmailID}
                        />
                    </ReplaceStringKeyword>
                </Box>
            </Content>
            <InfoSection>
                <Box>
                    <Typography>{translations.recommendationProfiles!.infoSectionTitle}</Typography>
                </Box>
                <Box>
                    <Typography>{translations.recommendationProfiles!.infoContent01}</Typography>
                    <Typography>{translations.recommendationProfiles!.infoContent02}</Typography>
                    <Typography>{translations.recommendationProfiles!.infoContent03}</Typography>
                </Box>
            </InfoSection>
        </Container>
    </MarketingPage>;
};

export default MarketingDisableFeaturePage;
