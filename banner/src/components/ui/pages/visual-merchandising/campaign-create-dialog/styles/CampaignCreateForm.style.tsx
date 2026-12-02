import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { styled, FormControl as MuiFormControl } from '@mui/material';

export const Body = styled(Box)(({ theme }) => ({
    height: 500,
    maxHeight: 'max-content !important',
    '@media(max-height: 715px)': {
        height: '400px',
    },
    '@media(max-height: 610px)': {
        height: 'auto',
    },
    '& > :first-of-type': {
        padding: '24px 32px',
        '& > p:first-of-type': {
            fontSize: '14px',
            fontWeight: 500,
            color: theme.palette.primary.main
        }
    },
}));

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    marginBottom: '8px',
    position: 'relative',
    '& label': {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '22px',
        color: theme.palette.primary.main,
    }
});

export const InfoContainer = styled(Box)({
    width: '100%',
    padding: '12px',
    background: theme.palette.dev.custom05,
    'p': {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '16px',
        color: theme.palette.primary.main,
    }
});
