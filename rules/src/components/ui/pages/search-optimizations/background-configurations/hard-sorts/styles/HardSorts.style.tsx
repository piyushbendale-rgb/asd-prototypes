import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Section = styled(Box)({
    width: '100%',
    display: 'block',
    overflow: 'hidden',
    padding: '16px 24px 5px'
});

export const FormWrapper = styled(Box)({
    width: '100%',
    marginBottom: '100px'
});

export const Boosts = styled(Box)({
    gap: '8px',
    zIndex: '1',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: theme.palette.primary.contrastText,
    '> div': {
        display: 'flex',
        flexWrap: 'wrap',
        overflow: 'hidden',
        borderRadius: '4px',
        alignItems: 'center',
        padding: '10px 8px',
        justifyContent: 'space-between',
        background: theme.palette.primary.contrastText,
        border: '1px solid ' + theme.palette.athos.custom08,
        '& > div:nth-of-type(1)': {
            width: '100%'
        },
        '& > p': {
            fontSize: '14px',
            fontWeight: '600',
            color: theme.palette.greyColor.dark2
        }
    }
});

export const SectionContent = styled(Box)({
    gap: '8px',
    width: '100%',
    display: 'block',
    '&& .MuiFormControlLabel-label': {
        fontSize: '14px',
        fontWeight: '600',
        color: theme.palette.black.light
    },
    '& > button': {
        marginTop: '20px',
        paddingLeft: '16px',
        paddingRight: '16px'
    }
});

export const SectionTitle = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    color: theme.palette.primary.main
});

export const SectionHeader = styled(Box)({
    width: '100%',
    display: 'flex',
    paddingBottom: '8px',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    'button': {
        color: theme.palette.dev.custom03,
        'svg': {
            color: ' inherit'
        }
    },
});

export const TabContentBox = styled(Box)({
    width: '100%',
    display: 'flex',
    padding: '16px 24px 5px',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    '& > :first-of-type': {
        padding: '0 15px 0 0',
        '& > :first-of-type': {
            width: '100%',
            fontSize: '16px',
            fontWeight: '500',
            lineHeight: '28px',
            color: theme.palette.primary.main
        },
        '& > :nth-of-type(2)': {
            width: '100%',
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '22px',
            maxWidth: 'max-content',
            color: theme.palette.athos.custom02
        }
    },
    '& > :nth-of-type(2)': {
        gap: '12px',
        height: 'auto',
        display: 'flex',
        minWidth: '405px',
        alignItems: 'center',
        justifyContent: 'space-between'
    }
});
