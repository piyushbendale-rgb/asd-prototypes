import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonSubmitButton from '@/components/ui/common/submit-button/Index';

export const DialogBody = styled(Box)({
    height: 'auto'
});

export const DialogAction = styled(Box)({
    gap: '10px',
    display: 'flex',
    justifyContent: 'flex-end',
    padding: '0 32px 32px 32px'
});

export const SubmitButton = styled(CommonSubmitButton, {
    shouldForwardProp: (prop) => prop !== 'isSearchEnabled'
})<
    {
        isSearchEnabled?: boolean
    }
>((
    {
        isSearchEnabled
    }
) => (
    {
        background: isSearchEnabled ? theme.palette.deepOrange.dark4 : '',
        '&:hover': {
            background: isSearchEnabled ? alpha(theme.palette.deepOrange.dark4, 0.9) : '',
        }
    }
));

export const Container = styled(Box)(({ theme }) => ({
    padding: '32px',
    '& > p:nth-of-type(1)': {
        fontWeight: 500,
        fontSize: '16px',
        padding: '0 0 24px',
        color: theme.palette.athos.main,
        '& > span:nth-of-type(1)': {
            paddingLeft: '5px'
        }
    },
    '& > p:nth-of-type(2), & > p:nth-of-type(3)': {
        fontWeight: 400,
        fontSize: '14px',
        lineHeight: '20px',
        marginBottom: '15px',
        color: theme.palette.athos.custom02
    }
}));

export const CardsContainer = styled(Box)({
    gap: '16px',
    display: 'flex'
});
