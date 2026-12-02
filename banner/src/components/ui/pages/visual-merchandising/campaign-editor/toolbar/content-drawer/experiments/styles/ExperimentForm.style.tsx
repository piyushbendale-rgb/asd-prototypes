import theme from '@/components/theme';
import { Box, styled, Typography } from '@mui/material';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const Title = styled(Typography)({
    fontSize: '16px',
    fontWeight: '400',
    marginTop: '12px',
    width: 'max-content',
    color: theme.palette.primary.main,
});

export const NewExperimentSection = styled(Box)({
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    gap: '20px',
    button: {
        margin: '0 auto'
    }
});

export const Section = styled(Box)({
    marginBottom: '8px',
    button: {
        margin: '4px auto',
        display: 'flex'
    }
});

export const SectionTitle = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    color: theme.palette.primary.main,
});

export const SectionSubtitle = styled(Typography)({
    fontSize: '13px',
    fontWeight: '400',
    whiteSpace: 'normal',
    paddingBottom: '16px',
    color: theme.palette.athos.custom02,
});

export const DateTimeContainer = styled(Box)({
    padding: '16px',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '.MuiFormControl-root ': {
        width: '100%',
    },
    '&&& .MuiOutlinedInput-root': {
        maxWidth: '100%',
    },
    p: {
        whiteSpace: 'normal'
    }
});

export const TypoUntil = styled(Typography)({
    margin: '8px 0px',
    fontSize: '12px',
    fontWeight: '400',
    textAlign: 'center',
    color: theme.palette.athos.custom02
});

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    position: 'relative',
    padding: '16px 16px 0 16px',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '& label': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        marginBottom: '16px',
        color: theme.palette.primary.main,
    }
});

export const EndDateNote = styled(Typography)({
    color: 'var(--Primary-Main, #1C71BF)',
    fontSize: '12px',
    textAlign: 'left',
    fontStyle: 'normal',
    fontWeight: 400,
    lineHeight: '150%',
});
