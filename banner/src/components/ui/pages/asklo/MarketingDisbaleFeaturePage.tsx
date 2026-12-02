import React from 'react';
import { useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { Container, InfoSection, Content } from '@/components/ui/pages/asklo/styles/MarketingDisbaleFeaturePage.styles';

const MarketingDisableFeaturePage = () => {
    const { translations } = useTranslation();
    return <Container>
        <Content>
            <Typography>{translations.asklo!.bannerTitle}</Typography>
            <Box>
                <Typography>{translations.asklo!.bannerSubTitle}</Typography>
                <ReplaceStringKeyword
                    inputText={translations.asklo!.ContactCustomerSuccessText}
                    searchText='__EmailID__'>
                    <Link
                        href={`mailto:${translations.asklo!.contactCustomerSuccessEmailID}`}
                        target='_blank'
                        label={translations.asklo!.contactCustomerSuccessEmailID}
                    />
                </ReplaceStringKeyword>
            </Box>
        </Content>
        <InfoSection>
            <Box>
                <Typography>{translations.asklo!.infoSectionTitle}</Typography>
            </Box>
            <Box>
                <Typography>{translations.asklo!.infoContent01}</Typography>
                <Typography>{translations.asklo!.infoContent02}</Typography>
                <Typography>{translations.asklo!.infoContent03}</Typography>
                <Typography>{translations.asklo!.infoContent04}</Typography>
            </Box>
        </InfoSection>
    </Container>;
};

export default MarketingDisableFeaturePage;
