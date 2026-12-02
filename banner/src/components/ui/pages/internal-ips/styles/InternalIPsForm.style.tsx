
import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    position: 'relative',
    padding: '0 32px 16px',
    '@media (max-height: 670px)': {
        padding: '0 32px 24px',
    },
    '& label': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.primary.main,
    }
});

export const IpFormatExampleBox = styled(Box)({
    padding: '16px 24px 15px',
    '& > :first-of-type': {
        display: 'flex',
        padding: '12px 16px 0',
        alignItems: 'baseline',
        flexDirection: 'column',
        backgroundColor: theme.palette.deepPurple.accent1,
        '& pre': {
            width: '100%',
            padding: '16px',
            display: 'flex',
            fontSize: '14px',
            marginTop: '8px',
            fontWeight: '400',
            lineHeight: '24px',
            flexDirection: 'column',
            color: theme.palette.athos.custom10,
            background: theme.palette.athos.custom09,
        }
    }
});

export const IpAdressFormDescription = styled(Box)({
    '& > div:first-of-type': {
        padding: 0
    }
});

export const Title = styled(Box)({
    color: theme.palette.athos.custom02,
});

export const Example = styled(Box)({
    color: theme.palette.primary.main,
});

export const Container = styled(Box)({
    display: 'flex',
    gap: '8px',

    '& > :first-of-type': {
        paddingLeft: '32px',
    },

    '& > :last-of-type': {
        paddingRight: '32px',
    },
});
