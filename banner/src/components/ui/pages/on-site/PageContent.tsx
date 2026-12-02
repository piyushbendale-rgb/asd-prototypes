import React from 'react';
import { useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { Container, InfoSection, Content } from '@/components/ui/pages/on-site/styles/PageContent.style';

const PageContent = () => {
    const { translations } = useTranslation();
    return <Container>
        <Content>
            <Typography>{translations.personalization!.bannerTitle}</Typography>
            <Box>
                <Typography>{translations.personalization!.bannerSubTitle}</Typography>
                <ReplaceStringKeyword
                    inputText={translations.personalization!.ContactCustomerSuccessText}
                    searchText='__EmailID__'>
                    <Link
                        href={`mailto:${translations.personalization!.ContactCustomerEmailId}`}
                        target='_blank'
                        showUnderline={true}
                        label={translations.personalization!.ContactCustomerEmailId}
                    />
                </ReplaceStringKeyword>
            </Box>
        </Content>
        <InfoSection>
            <Box>
                <Typography>{translations.personalization!.infoSectionTitle}</Typography>
            </Box>
            <Box>
                <Typography>{translations.personalization!.infoContent01}</Typography>
                <Typography>{translations.personalization!.infoContent02}</Typography>
                <Typography>{translations.personalization!.infoContent03}</Typography>
            </Box>
        </InfoSection>
    </Container>;
};

export default PageContent;
