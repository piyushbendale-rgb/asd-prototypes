import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Container = styled(Box)({
    width: '100%',
    display: 'flex',
    padding: '16px',
    flexDirection: 'column',
    justifyContent: 'center',
    '& p:nth-of-type(1)': {
        fontSize: '14px',
        fontWeight: '500',
        padding: '6px 0',
        color: theme.palette.primary.main
    },
    '& p:nth-of-type(2)': {
        fontSize: '13px',
        fontWeight: '400',
        whiteSpace: 'normal',
        color: theme.palette.athos.custom02,
    },
    button: {
        margin: '16px auto 8px'
    }
});

export const Section = styled(Box)({
    marginBottom: '8px',
    button: {
        margin: '4px auto',
        display: 'flex',
    }
});

export const SectionTitle = styled(Typography)({
    fontSize: '16px',
    fontWeight: '600',
    color: theme.palette.primary.main,
});

export const SectionSubtitle = styled(Typography)({
    fontSize: '12px',
    marginTop: '0px',
    color: theme.palette.greyColor.dark2,
});

export const DateTimeContainer = styled(Box)({
    display: 'block',
    marginTop: '16px',
    marginBottom: '32px',
    '& .MuiTextField-root': {
        display: 'block',
    },
    '&&& .MuiOutlinedInput-root': {
        gap: '10px',
        maxWidth: '526px',
    },
    '& .MuiTypography-root': {
        textAlign: 'left',
        margin: '10px 0px'
    }
});

export const WinnerContainer = styled(Box)({
    gap: '14px',
    display: 'flex',
    height: '300px',
    textAlign: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'center',
    'p:nth-of-type(1)': {
        width: '220px',
        fontSize: '16px',
        fontWeight: '500',
        whiteSpace: 'normal',
        color: theme.palette.athos.custom02
    },
    'p:nth-of-type(2)': {
        width: '180px',
        fontSize: '12px',
        fontWeight: '400',
        whiteSpace: 'normal',
        color: theme.palette.athos.custom02
    },
    svg: {
        width: '40px',
        height: '40px',
        fill: theme.palette.athos.custom03
    }
});

export const Note = styled(Box)({
    gap: '6px',
    width: '100%',
    padding: '12px 32px',
    height: 'max-content',
    display: 'inline-flex',
    justifyContent: 'start',
    alignItems: 'flex-start',
    background: '#FFF3E0', // TODO:Color not available in pallette
    '& span': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.primary.main,
    },
    '& p': {
        fontSize: '14px',
        fontWeight: '600',
        lineHeight: '22px',
        whiteSpace: 'normal',
        color: theme.palette.black.dark5
    }
});
