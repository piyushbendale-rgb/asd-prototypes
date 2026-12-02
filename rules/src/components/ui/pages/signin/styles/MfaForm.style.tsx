import theme from '@/components/theme';
import { InputBase, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonSubmitButton from '@/components/ui/common/submit-button/Index';
export const StyledInput = styled(InputBase)(({ theme }) => ({
    width: 49,
    height: 61,
    fontSize: 14,
    borderRadius: 8,
    fontWeight: 500,
    textAlign: 'center',
    border: `1px solid ${theme.palette.grey[300]}`,

    '& input': {
        textAlign: 'center',
        padding: 0,
    },

    '&:focus-within': {
        boxShadow: `0 0 0 3px ${theme.palette.primary.light}`,
    },
}));

export const FormControl = styled(Box)({
    width: '100%',
    marginBottom: '8px',
    position: 'relative',
    '& label': {
        width: '100%',
        fontSize: '12px',
        display: 'block',
        fontWeight: '400',
        textAlign: 'left',
        lineHeight: '16px',
        marginBottom: '6px',
        color: theme.palette.primary.main
    }
});

export const SubmitButton = styled(CommonSubmitButton)({
    width: '100%',
    fontWeight: '400',
    marginBottom: '8px'
});

export const VerifyNote = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'isError',
    }
)<
    {
        isError: boolean,
    }
>((
    {
        isError
    }
) => (
    {
        zIndex: 9,
        width: '100%',
        display: 'flex',
        minHeight: '56px',
        marginBottom: '20px',
        alignItems: 'center',
        span: {
            width: '100%',
            padding: '8px',
            display: 'flex',
            fontSize: '13px',
            minHeight: '56px',
            fontWeight: '400',
            lineHeight: '20px',
            alignItems: 'center',
            justifyContent: 'center',
            color: isError ? '#C62828' : '#33691E',
            background: isError ? 'rgba(211, 47, 47, 0.08)' : 'rgba(46, 125, 50, 0.08)'
        }
    }
));
