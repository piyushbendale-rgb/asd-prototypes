import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    marginBottom: '8px',
    position: 'relative',
    '& label': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.primary.main,
    }
});

export const DialogContainerBox = styled(Box)({
    minHeight: '500px',
    '@media(max-height: 810px)': {
        minHeight: 'auto',
    },
    '& > :first-of-type': {
        maxHeight: '560px',
        overflow: 'auto',
        '@media(max-height: 810px)': {
            maxHeight: '460px'
        },
        '@media(max-height: 715px)': {
            maxHeight: '360px'
        },
        '@media(max-height: 610px)': {
            maxHeight: '260px'
        },
        '@media(max-height: 510px)': {
            maxHeight: '160px'
        },
        '@media(max-height: 410px)': {
            maxHeight: '120px'
        },
        '@media(max-height: 350px)': {
            maxHeight: '70px'
        },
        '@media(max-height: 320px)': {
            maxHeight: '50px'
        }
    },
    '& > :nth-of-type(2)': {
        padding: '0 32px',
        button: {
            color: theme.palette.athos.custom03
        }
    }
});

export const NewFieldBox = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    '& > p:first-of-type': {
        fontSize: '16px',
        fontWeight: '500',
        marginRight: '18px',
        marginBottom: '36px',
        color: theme.palette.primary.main
    },
    '& > div > button': {
        marginBottom: '36px'
    }
});

export const SwitchBox = styled(Box)({
    marginBottom: '16px',
    '& > :first-of-type': {
        gap: '16px',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        '& label': {
            fontWeight: '400',
            marginBottom: '0px',
            color: theme.palette.athos.custom02
        }
    }
});
