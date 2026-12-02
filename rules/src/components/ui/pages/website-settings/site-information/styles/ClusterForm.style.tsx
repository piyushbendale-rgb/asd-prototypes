import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CommonSubmitButton from '@/components/ui/common/submit-button/Index';

export const ClusterCard = styled(Box)({
    gap: '10px',
    display: 'flex',
    flexWrap: 'wrap',
    padding: '8px 32px',
    '& > div': {
        width: '32.5%'
    }
});

export const ErrorText = styled(Box)({
    padding: '8px 32px',
    minHeight: '44px',
    width: '100%'
});

export const SubmitButton = styled(CommonSubmitButton)({
    background: theme.palette.red.dark2,
    '&:hover': {
        background: alpha(theme.palette.red.dark2, 0.85)
    }
});

export const SubTitle = styled(Typography)({
    fontWeight: 400,
    fontSize: '14px',
    lineHeight: '150%',
    padding: '16px 32px',
    color: theme.palette.athos.custom02
});

export const ClusterCardDescription = styled(Box)({
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '20px',
    color: theme.palette.athos.custom02
});
