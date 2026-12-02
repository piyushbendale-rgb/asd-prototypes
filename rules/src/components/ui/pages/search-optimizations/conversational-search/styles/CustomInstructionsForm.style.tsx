import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const Container = styled(Box)({
    padding: '16px 24px',
    '& > div:first-of-type': {
        '& > p:first-of-type': {
            color: theme.palette.primary.main,
            fontSize: '16px',
            fontWeight: 500,
            lineHeight: '24px'
        },
        '& > p:nth-of-type(2)': {
            color: theme.palette.athos.custom02,
            fontSize: '14px',
            fontWeight: 400,
            lineHeight: '22px'
        }
    },
});

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    display: 'block',
    '& label': {
        fontSize: '16px',
        fontWeight: '500',
        lineHeight: '28px',
        color: theme.palette.primary.main,
        marginBottom: '4px',
        span: {
            color: theme.palette.red.dark2
        }
    },
    '& > p:first-of-type': {
        marginTop: '4px',
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '22px',
        padding: '0 24px',
        color: theme.palette.athos.custom02,
    },
    '& > div > p': {
        display: 'flex',
        justifyContent: 'flex-start',
        gap: '10px',
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '18px',
        marginTop: '4px',
        '& > span:first-of-type': {
            color: theme.palette.athos.custom02,
        },
        '& > span:last-of-type': {
            color: theme.palette.red.accent2,
        }
    },
});

export const Section = styled(Box)({
    margin: '16px 0'
});

export const SectionContent = styled(Box)({
    border: `1px solid ${theme.palette.athos.custom07}`,
    borderRadius: '16px',
    marginTop: '12px',
    '& > div': {
        '& > .MuiFormControl-root': {
            padding: '10px 24px',
        },
        '& > .MuiFormControl-root > p:first-of-type': {
            marginBottom: '4px',
            color: theme.palette.primary.main,
            fontSize: '12px',
            fontWeight: 400,
            lineHeight: '18px'
        }
    },
    '& > div + div > div:first-of-type': {
        borderTop: `1px solid ${theme.palette.athos.custom07}`,
    }
});

export const TabButton = styled(Button)({
    height: '40px',
    padding: '8px 16px',
    borderRadius: '4px',
    background: 'rgba(33, 150, 243, 0.30)', //TODO: color not in palette
    fontSize: '14px',
    fontWeight: 400,
    color: theme.palette.primary.main,
    '&:hover': {
        background: 'rgba(33, 150, 243, 0.30)', //TODO: color not in palette
    }
});
