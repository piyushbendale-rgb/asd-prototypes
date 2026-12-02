import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    position: 'relative',
    '& label': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '18px',
        marginBottom: '4px',
        color: theme.palette.primary.main,
    }
});

export const Container = styled(Box)({
    gap: '24px',
    display: 'flex',
    padding: '0 20px 0 28px',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    '& > div:nth-of-type(1)': {
        width: '30%'
    },
    '& > div:nth-of-type(2)': {
        width: '70%'
    }
});

export const DoubleFieldContainer = styled(Box)({
    gap: '24px',
    display: 'flex',
    alignItems: 'flex-start'
});

export const EmptyCode = styled(Box)({
    width: '100%',
    minHeight: '542px',
    '& label': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '18px',
        marginBottom: '4px',
        color: theme.palette.primary.main,
    },
    '& > div:nth-of-type(1)': {
        width: '100%',
        display: 'flex',
        minHeight: '518px',
        alignItems: 'center',
        flexDirection: 'column',
        justifyContent: 'center',
        background: '#F2F3FD',  //TODO: Color not in pallatte
        '& > p:nth-of-type(1)': {
            fontSize: '16px',
            fontWeight: '600',
            lineHeight: '28px',
            color: theme.palette.primary.main,
        },
        '& > p:nth-of-type(2)': {
            width: '380px',
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '22px',
            textAlign: 'center',
            color: theme.palette.athos.custom02,
        }
    }
});

export const JsonEditorBox = styled(Box)({
    height: '20px',
    margin: '0 0 4px 0',
    p: {
        margin: '0'
    }
});
