import { styled } from '@mui/material';
import NlpBanner from '@/assets/images/nlp-background.png';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)(({ theme }) => ({
    width: '100%',
    borderRadius: 8,
    padding: '0 24px',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundImage: `url(${NlpBanner.src})`,
    backgroundColor: theme.palette.deepPurple.accent1,
    // Header text style
    '& > :first-of-type': {
        gap: '8px',
        display: 'flex',
        padding: '24px 0 0',
        alignItems: 'center',
        '& > p': {
            fontWeight: 500,
            fontSize: '14px',
            lineHeight: '150%',
            color: theme.palette.athos.custom05
        },
        svg: {
            path: {
                fill: theme.palette.athos.custom05
            }
        },
    },
}));

export const Content = styled(Box)({
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between'
});

export const LeftContent = styled(Box)(({ theme }) => ({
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
            maxWidth: '460px',
            lineHeight: '120%',
            color: theme.palette.primary.main
        },
        '& > p:nth-of-type(2), & > p:nth-of-type(3)': {
            fontWeight: 400,
            fontSize: '14px',
            padding: '15px 0',
            maxWidth: '498px',
            lineHeight: '150%',
            color: theme.palette.athos.custom02
        },
        '& > p:nth-of-type(3)': {
            padding: '0',
        },
        '& > span': {
            fontWeight: 400,
            fontSize: '14px',
            maxWidth: '498px',
            lineHeight: '22px',
            padding: '5px 0 15px 0',
            display: 'inline-block',
            color: theme.palette.athos.custom02,
            '&  div': {
                display: 'inline-block'
            }
        }
    },
}));
