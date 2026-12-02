import React from 'react';
import { useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import MarketingPage from '@/components/ui/common/marketing-page/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { Container, InfoSection, Content } from '@/components/ui/pages/on-site/bundle-profiles/styles/MarketingDisableFeaturePage.style';

const MarketingDisableFeaturePage = () => {
    const { translations } = useTranslation();
    return <MarketingPage
        headerTitle={translations.bundleProfiles!.marketingPageHeaderTitle}
        headerIcon='AccountCircleOutlined'
    >
        <Container>
            <Content>
                <Typography>{translations.bundleProfiles!.bannerTitle}</Typography>
                <Box>
                    <Typography>{translations.bundleProfiles!.bannerSubTitle}</Typography>
                    <Typography>{translations.bundleProfiles!.bannerSubTitle01}</Typography>
                    <ReplaceStringKeyword
                        inputText={translations.bundleProfiles!.ContactCustomerSuccessText}
                        searchText='__EmailID__'>
                        <Link
                            href={`mailto:${translations.bundleProfiles!.ContactCustomerEmailId}`}
                            target='_blank'
                            label={translations.bundleProfiles!.ContactCustomerEmailId}
                        />
                    </ReplaceStringKeyword>
                </Box>
            </Content>
            <InfoSection>
                <Box>
                    <Typography>{translations.bundleProfiles!.infoSectionTitle}</Typography>
                </Box>
                <Box>
                    <Typography>{translations.bundleProfiles!.infoContent01}</Typography>
                    <Typography>{translations.bundleProfiles!.infoContent02}</Typography>
                    <Typography>{translations.bundleProfiles!.infoContent03}</Typography>
                    <Typography>{translations.bundleProfiles!.infoContent04}</Typography>
                </Box>
            </InfoSection>
        </Container>;
    </MarketingPage>;
};

export default MarketingDisableFeaturePage;
