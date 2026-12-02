import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const Card = styled(Box)({
    width: '100%',
    border: '1px solid #D2DEEB', // TODO: Color not available in palette
    borderRadius: '12px',
    overflow: 'hidden'
});

export const Header = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '10px 24px',
    '& > p': {
        fontSize: '14px',
        fontWeight: 500,
        lineHeight: '150%',
        color: theme.palette.athos.custom13
    },
    svg: {
        width: '20px',
        height: '20px',
        fill: theme.palette.deepOrange.dark4
    }
});

export const UsageWrapper = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '8px 24px',
    backgroundColor: theme.palette.deepPurple.accent1,
    borderTop: '1px solid #D2DEEB', // TODO: Color not available in palette
    borderBottom: '1px solid #D2DEEB'
});

export const StatGroup = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    '& > :first-of-type': {
        fontSize: '14px',
        fontWeight: 500,
        lineHeight: '20px',
        color: theme.palette.primary.main
    },
    '& > div:nth-of-type(2) > p:first-of-type': {
        color: theme.palette.red.dark2
    }
});

export const Stat = styled(Box)({
    display: 'flex',
    alignItems: 'baseline',
    gap: '4px',
    '& > p:first-of-type': {
        fontSize: '14px',
        fontWeight: 500,
        lineHeight: '22px',
        color: theme.palette.primary.main
    },
    '& > p:last-of-type': {
        fontSize: '12px',
        fontWeight: 400,
        lineHeight: '22px',
        color: theme.palette.primary.main
    }
});

export const TitleSubtitleWrapper = styled(Box)({
    padding: '0 15px 0 0',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    '& > div': {
        '& > p:nth-of-type(1)': {
            width: '100%',
            fontSize: '14px',
            fontWeight: '500',
            lineHeight: '22px',
            marginBottom: '4px',
            color: theme.palette.primary.main,
        },
        '& > p:nth-of-type(2)': {
            width: '100%',
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '20px',
            color: theme.palette.athos.custom02
        }
    },
    '& > div:nth-of-type(2)': {
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        padding: '8px 16px',
        background: '#EEF0F9',  // TODO: Color not available in palette
        '& p:first-of-type': {
            fontSize: '18px',
            fontWeight: '600',
            lineHeight: '26px',
            marginBottom: '2px',
            color: theme.palette.primary.main,
        },
        '& > p:nth-of-type(2)': {
            fontSize: '13px',
            fontWeight: '400',
            lineHeight: '20px',
            color: theme.palette.athos.custom02
        }
    }
});

export const ContentWrapper = styled(Box)({
    padding: '18px 24px',
});

export const FormControl = styled(MuiFormControl)({
    maxWidth: '490px',
    display: 'block',
    paddingTop: '24px',
    '& > div > p': {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '18px',
        marginTop: '4px',
        color: theme.palette.red.accent2,
    },
});

export const NotesContainer = styled(Box)({
    padding: '8px 16px',
    backgroundColor: '#EEF0F9', // TODO: Color not available in palette
    '& > div:first-of-type': {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        '& > p': {
            fontSize: '14px',
            fontWeight: 500,
            lineHeight: '20px',
            color: theme.palette.primary.main
        },
        svg: {
            width: '16px',
            height: '16px',
            fill: theme.palette.primary.main
        }
    },
    '& > p:last-of-type': {
        paddingLeft: '22px',
        fontSize: '13px',
        fontWeight: 400,
        lineHeight: '20px',
        color: theme.palette.primary.main
    }
});

export const NotesList = styled('ul')({
    margin: 0,
    padding: 0,
    listStyle: 'none',
    '& > li': {
        position: 'relative',
        paddingLeft: '34px',
        fontSize: '14px',
        fontWeight: 400,
        lineHeight: '22px',
        color: theme.palette.primary.main,
        '&::before': {
            content: '"-"',
            position: 'absolute',
            left: '22px'
        }
    }
});
