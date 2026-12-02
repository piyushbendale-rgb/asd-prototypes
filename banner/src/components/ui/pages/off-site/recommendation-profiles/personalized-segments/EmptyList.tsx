import React from 'react';
import { useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { Box } from '@/components/ui/pages/off-site/recommendation-profiles/personalized-segments/styles/EmptyList.style';

const EmptyList: React.FC<{}> = () => {
    const { translations } = useTranslation();

    return (
        <EmptyListBox data-automationtestid='emptylistbox'>
            <Icons.ComputerAdd />
            <Box>
                <Typography>
                    {translations.marketingAutomation!.addProviderConnectionLabel}
                </Typography>
                <Typography sx={{ fontSize: '12px' }}>
                    {translations.marketingAutomation!.noMarketingProvidersDefined}
                </Typography>
                <Typography>
                    <ReplaceStringKeyword
                        inputText={translations.marketingAutomation!.noMarketingProvidersDefinedContactSuccessManager}
                        searchText='CUSTOMER_SUCCESS_MANAGER'
                    >
                        <Link
                            href={`mailto:${translations.marketingAutomation!.contactCustomerSuccessEmailID}`}
                            target='_blank'
                            label={translations.marketingAutomation!.noMarketingProvidersDefinedCustomerSuccessManagerLabel}
                            showUnderline={true}
                        />
                    </ReplaceStringKeyword>
                </Typography>
            </Box>
        </EmptyListBox>
    );
};

export default EmptyList;
