import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Link from '@/components/ui/common/link/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import NlpEnableBanner1380 from '@/assets/images/nlp-background.png';
import MuiButton from '@/components/ui/common/elements/input/Button/Index';

export const Container = styled(Box)({
    borderRadius: 8,
    padding: '24px',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundColor: theme.palette.deepPurple.accent1,
    backgroundImage: `url(${NlpEnableBanner1380.src})`,
});

export const LinkButton = styled(Link)({
    width: '252px',
    display: 'flex',
    fontWeight: 400,
    fontSize: '14px',
    minHeight: '40px',
    borderRadius: '4px',
    padding: '6px 16px',
    alignItems: 'center',
    marginBottom: '22px',
    justifyContent: 'center',
    background: theme.palette.athos.main,
    color: theme.palette.primary.contrastText,
    '&:hover': {
        background: theme.palette.primary.dark
    },
    div: {
        alignItems: 'center',
        justifyContent: 'center'
    }
});

export const Title = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isSearchEnabled'
})<
    {
        isSearchEnabled?: boolean
    }
>((
    {
        isSearchEnabled
    }
) => (
    {
        width: '572px',
        button: {
            marginBottom: '22px',
            background: isSearchEnabled ? theme.palette.deepOrange.dark4 : '',
            '&:hover': {
                background: isSearchEnabled ? alpha(theme.palette.deepOrange.dark4, 0.9) : '',
            }
        },
        '& p:nth-of-type(1)': {
            fontWeight: 500,
            fontSize: '24px',
            lineHeight: '32px',
            marginBottom: '22px',
            color: theme.palette.athos.main
        },
        '& p:nth-of-type(2)': {
            fontWeight: 400,
            fontSize: '14px',
            lineHeight: '20px',
            marginBottom: '22px',
            color: theme.palette.athos.custom02,
            span: {
                color: isSearchEnabled ? theme.palette.deepOrange.dark4 : theme.palette.athos.custom03
            }
        },
        '& p:nth-of-type(3)': {
            fontWeight: 400,
            fontSize: '14px',
            lineHeight: '20px',
            marginBottom: '22px',
            color: theme.palette.athos.custom02
        }
    }
));

export const ContentBox = styled(Box)({
    margin: '16px 0',
    padding: '24px',
    display: 'flex',
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    background: theme.palette.primary.contrastText
});

export const Button = styled(MuiButton)({
    background: theme.palette.athos.custom05
});

export const LeftContentBox = styled(Box)({
    width: '50%',
    minHeight: '200px',
    paddingRight: '24px',
    borderRight: '1px solid #EBEBEB', // Color not in the palette 
    '& > div:first-of-type': {
        display: 'flex',
        paddingBottom: '24px',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        '& > p:first-of-type': {
            fontWeight: 500,
            fontSize: '20px',
            lineHeight: '32px',
            color: theme.palette.primary.main
        },
    },
    '& > p:nth-of-type(1)': {
        fontWeight: 400,
        fontSize: '14px',
        lineHeight: '22px',
        color: theme.palette.athos.custom02
    }
});

export const InfoText = styled(Box)({
    fontWeight: 400,
    display: 'flex',
    flexWrap: 'wrap',
    fontSize: '14px',
    lineHeight: '20px',
    marginBottom: '22px',
    color: theme.palette.athos.custom02,
    span: {
        display: 'flex',
        paddingRight: '5px'
    }
});

export const Footer = styled(Box)({
    padding: '16px 0',
    'p': {
        fontWeight: 400,
        fontSize: '14px',
        lineHeight: '20px',
        color: theme.palette.athos.custom02
    }
});

export const RightContentBox = styled(LeftContentBox)({
    borderRight: 'none',
    padding: '0 0 0 24px'
});
