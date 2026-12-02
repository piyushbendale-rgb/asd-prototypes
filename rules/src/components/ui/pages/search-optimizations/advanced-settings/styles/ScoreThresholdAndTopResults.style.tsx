import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const Card = styled(Box)({
    width: '100%',
    maxWidth: '100%',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.athos.custom07}`,
    background: theme.palette.primary.contrastText,
    padding: '16px 24px',
    marginBottom: '16px',
    '& .MuiInputBase-root': {
        background: theme.palette.primary.contrastText,
    },
});

export const SectionBox = styled(Box)({
    padding: '8px',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.athos.custom07}`,
    alignSelf: 'stretch',
    alignItems: 'center',
    '& > p:first-of-type': {
        color: theme.palette.primary.main,
        fontSize: '12px',
        fontWeight: 400,
        lineHeight: '150%',
        marginBottom: '4px'
    }
});

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    marginBottom: '8px',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    '& label': {
        color: theme.palette.primary.main,
        fontSize: '16px',
        fontWeight: 500,
        lineHeight: '150%',
        marginBottom: '10px',
        span: {
            color: theme.palette.red.dark2
        }
    },
    '& > p:first-of-type': {
        color: theme.palette.athos.custom02,
        fontSize: '14px',
        fontWeight: 400,
        lineHeight: '22px',
        marginBottom: '10px'
    },
    '& .MuiFormHelperText-root': {
        marginTop: 0,
    },
    '& .MuiInputBase-input': {
        background: theme.palette.primary.contrastText
    }
});
