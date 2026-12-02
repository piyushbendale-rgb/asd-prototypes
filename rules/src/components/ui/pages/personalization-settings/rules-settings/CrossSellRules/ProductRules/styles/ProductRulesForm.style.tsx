import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const ProductListContainer = styled(Box)({
    overflow: 'auto',
    padding: '24px 12px',
    marginBottom: '12px',
    background: theme.palette.athos.custom04,
});

export const SubTitle = styled(Typography)({
    fontWeight: 400,
    fontSize: '14px',
    padding: '16px 32px',
    marginBottom: '10px',
    color: theme.palette.athos.custom02,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`
});

export const HelperTextBox = styled(Typography)({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    padding: '0 32px 12px 32px',
    p: {
        marginTop: '0px'
    }
});
