import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    gap: '16px',
    display: 'flex',
    flexWrap: 'wrap',
    marginTop: '16px',
});

export const CampaignTypeSelectDescription = styled(Box)(({ theme }) => ({
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '20px',
    color: theme.palette.athos.custom02,
    a: {
        color: theme.palette.athos.custom03
    }
}));
