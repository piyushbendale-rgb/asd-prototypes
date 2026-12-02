import theme from '@/components/theme';
import { styled } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Title = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '150%',
    padding: '16px 16px 4px 16px',
    color: theme.palette.primary.main
});

export const SubTitle = styled(Typography)({
    fontSize: '12px',
    padding: '0 16px',
    fontWeight: '400',
    lineHeight: '150%',
    whiteSpace: 'normal',
    color: theme.palette.athos.custom02
});
