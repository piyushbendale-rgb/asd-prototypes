import React, { useState } from 'react';
import Link from '@/components/ui/common/link/Index';
import { useTranslation, useSearchConfigurations } from '@/store';
import SearchConfigurationName from '@/enums/search-configuration-name';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import ConfirmationDialog from '@/components/ui/pages/on-site/search-category/ConfirmationDialog';
import { Container, Button, Title, InfoText, Footer } from '@/components/ui/pages/on-site/search-category/styles/EnableDisabledSearchCategory.style';

const EnableDisabledSearchCategory: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const { searchConfigurations } = useSearchConfigurations();
    const isSearchEnabled = searchConfigurations[SearchConfigurationName.PERSONALIZED_BY_DEFAULT]?.value === '1';

    return <Container>
        <Title isSearchEnabled={isSearchEnabled}>
            <Typography>
                {translations.searchAndCategory!.searchPageTitle}
            </Typography>
            <Typography>
                {translations.searchAndCategory!.searchPageSubTitle}
                <span>
                    {!isSearchEnabled
                        ? translations.searchAndCategory!.searchPageDisableText
                        : translations.searchAndCategory!.searchPageEnableText}
                </span>
            </Typography>
            <Button
                onClick={() => { setIsDialogOpen(true); }}
                variant='contained'
            >
                {isSearchEnabled
                    ? translations.searchAndCategory!.searchDisableButtonText
                    : translations.searchAndCategory!.searchEnableButtonText}
            </Button>
            <Typography>
                {!isSearchEnabled
                    ? translations.searchAndCategory!.selectOptionEnableText
                    : translations.searchAndCategory!.selectOptionText}
            </Typography>
        </Title>
        <InfoText>
            <ReplaceStringKeyword
                inputText={translations.searchAndCategory!.knowledgeBaseText}
                searchText='__LINK__'>
                <Link
                    href={translations.searchAndCategory!.knowledgeBaseLink}
                    target='_blank'
                    label={translations.searchAndCategory!.knowledgeBaseLinkText}
                    showUnderline={true}
                />
            </ReplaceStringKeyword>
            <ReplaceStringKeyword
                inputText={translations.searchAndCategory!.contactCustomerSuccessText}
                searchText='__EmailID__'>
                <Link
                    href={`mailto:${translations.searchAndCategory!.contactCustomerEmailId}`}
                    target='_blank'
                    label={translations.searchAndCategory!.contactCustomerEmailId}
                    showUnderline={true}
                />
            </ReplaceStringKeyword>
        </InfoText>
        <Footer>
            <Typography>{translations.searchAndCategory!.infoSectionTitle}</Typography>
        </Footer>
        <ConfirmationDialog isDialogOpen={isDialogOpen} setIsDialogOpen={setIsDialogOpen} />
    </Container>;
};

export default EnableDisabledSearchCategory;
