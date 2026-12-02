import theme from '@/components/theme';
import { styled, Typography } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    borderRadius: '4px',
    backgroundColor: theme.palette.deepPurple.accent1,
    margin: '8px 0',
    minHeight: '426px',
    padding: theme.spacing(10),
});

export const IconWrapper = styled(Box)({
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing(2),
    
    '& .MuiSvgIcon-root': {
        fontSize: '40px',
    },
});

export const Message = styled(Typography)({
    fontSize: '14px',
    lineHeight: '22px',
    color: theme.palette.athos.custom02,
    textAlign: 'center',
    maxWidth: '400px',
    fontWeight: 400,
});
