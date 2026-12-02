import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const FormControl = styled(MuiFormControl)(({ theme }) => ({
    width: '100%',
    marginTop: '16px',
    marginBottom: '8px',
    position: 'relative',
    '& label': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.primary.main,
    }
}));

export const DialogBody = styled(Box)({
    height: 500
});

export const Container = styled(Box)(({ theme }) => ({
    padding: '0 32px 50px 32px',
    '& > p:first-of-type': {
        fontSize: '16px',
        fontWeight: 500,
        padding: '16px 0',
        color: theme.palette.athos.custom10
    }
}));

export const CardsContainer = styled(Box)({
    gap: '16px',
    display: 'flex'
});
