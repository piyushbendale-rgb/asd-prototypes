import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const InlineTextBox = styled(Box)({
    '& > p:first-of-type': {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '22px',
        color: theme.palette.primary.main
    },
    '& > div > button:first-of-type': {
        marginBottom: '36px'
    }
});

export const Wrapper = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    '& > div > button:first-of-type': {
        marginBottom: '28px',
        width: '40px',
        height: '40px',
        color: theme.palette.red.dark2,
        svg: {
            width: '15px',
            height: '15px'
        }
    }
});

export const NoOption = styled(Box)({
    display: 'flex',
    fontSize: '12px',
    fontWeight: '400',
    marginRight: '18px',
    minHeight: '40px',
    borderRadius: '4px',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 0 28px 0',
    width: '100%',
    color: theme.palette.athos.custom02,
    backgroundColor: theme.palette.deepPurple.accent1,
});

export const DialogContainerBox = styled(Box)({
    minHeight: '450px',
    padding: '0 !important',
    '@media(max-height: 810px)': {
        minHeight: 'auto',
    },
    '& > :first-of-type': {
        maxHeight: '450px',
        overflow: 'auto',
        padding: '24px 32px 0 32px',
        '& > p:first-of-type': {
            padding: 0,
            fontWeight: 500,
            fontSize: '14px',
            color: theme.palette.primary.main
        },
        '@media(max-height: 715px)': {
            maxHeight: '360px',
        },
        '@media(max-height: 610px)': {
            maxHeight: '260px',
        },
        '@media(max-height: 510px)': {
            maxHeight: '160px',
        },
        '@media(max-height: 410px)': {
            maxHeight: 'max-content',
        }
    },
    '& > :nth-of-type(2)': {
        padding: '0 32px',
        button: {
            fontWeight: 400,
            color: theme.palette.athos.custom03
        }
    }
});

export const And = styled(Typography)({
    padding: '4px 8px',
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '22px',
    borderRadius: '4px',
    marginBottom: '20px',
    marginTop: '10px',
    width: 'max-content',
    whiteSpace: 'normal',
    textTransform: 'uppercase',
    color: theme.palette.primary.main,
    background: theme.palette.athos.custom08,
});
