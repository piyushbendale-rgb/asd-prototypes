import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import NlpEnableBanner1380 from '@/assets/images/nlp-background.png';
import MuiButton from '@/components/ui/common/elements/input/Button/Index';

export const ContainerBox = styled(Box)(({ theme }) => ({
    borderRadius: 8,
    padding: '0 24px',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundColor: theme.palette.deepPurple.accent1,
    backgroundImage: `url(${NlpEnableBanner1380.src})`,
    // Header text style
    '& > :first-of-type': {
        gap: '8px',
        display: 'flex',
        padding: '24px 0 0',
        '& > :first-of-type': {
            fontWeight: 500,
            fontSize: '14px',
            lineHeight: '28px',
            color: theme.palette.athos.custom05
        },
        svg: {
            path: {
                fill: theme.palette.athos.custom05
            }
        }
    },
}));

export const ContentBox = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    [theme.breakpoints.down('tab')]: {
        flexDirection: 'column-reverse',
    },
}));

export const Button = styled(MuiButton)(({ theme }) => ({
    background: theme.palette.athos.custom05
}));

export const LeftContentBox = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    '& > :first-of-type': {
        display: 'flex',
        minHeight: '397px',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-start',
        '& > p:first-of-type': {
            fontWeight: 500,
            fontSize: '20px',
            maxWidth: '503px',
            lineHeight: '120%',
            color: theme.palette.primary.main
        },
        '& > p:nth-of-type(2)': {
            fontWeight: 400,
            fontSize: '14px',
            padding: '23px 0',
            maxWidth: '503px',
            lineHeight: '150%',
            color: theme.palette.athos.custom02
        }
    }
}));
