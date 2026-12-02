import { styled } from '@mui/material';
import MarketingBG from '@/assets/images/nlp-background.png';
import Box from '@/components/ui/common/elements/layout/Box';

export const PageContentContainer = styled(Box)({
    width: '100%',
    padding: '0 24px'
});

export const Container = styled(Box)(({ theme }) => ({
    width: '100%',
    borderRadius: 8,
    padding: '32px',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundImage: `url(${MarketingBG.src})`,
    backgroundColor: theme.palette.deepPurple.accent1,
    // Header text style
    '& > :first-of-type': {
        gap: '8px',
        display: 'flex',
        alignItems: 'center',
        '& > p': {
            fontWeight: 600,
            fontSize: '16px',
            lineHeight: '150%',
            color: theme.palette.athos.custom05
        },
        svg: {
            transform: 'scale(0.8)',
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
        minHeight: '228px',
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
        '& > p:nth-of-type(2)': {
            fontWeight: 400,
            fontSize: '14px',
            padding: '15px 0',
            maxWidth: '498px',
            lineHeight: '150%',
            color: theme.palette.athos.custom02
        },
    },
    button: {
        backgroundColor: theme.palette.primary.main,
        svg: {
            width: '18px'
        }
    }
}));
