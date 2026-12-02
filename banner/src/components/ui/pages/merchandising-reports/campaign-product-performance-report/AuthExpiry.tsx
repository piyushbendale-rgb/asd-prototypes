import React from 'react';
import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Box } from '@/components/ui/pages/merchandising-reports/campaign-product-performance-report/styles/AuthExpiry.style';

const AuthExpiry = () => {
    const { translations } = useTranslation();

    return (
        <EmptyListBox data-automationtestid='listbox'>
            <Icons.WifiOff />
            <Box>
                <Typography>
                    {translations.reportingAuth!.authExpiryTitle}
                </Typography>
                <Typography>
                    {translations.reportingAuth!.authExpirySubtitle}
                </Typography>
            </Box>
            <Button
                startIcon={<Icons.Refresh />}
                variant="outlined"
                onClick={() => window.location.reload()}
                data-automationtestid='refreshpage-button'
            >
                {translations.reportingAuth!.authExpiryButtonText}
            </Button>
        </EmptyListBox>
    );
};

export default AuthExpiry;
