import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MarketingBanner from '@/assets/images/nlp-background.png';

export const Container = styled(Box)(({ theme }) => ({
    width: '100%',
    borderRadius: 8,
    margin: '0 16px',
    padding: '0 24px',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundImage: `url(${MarketingBanner.src})`,
    backgroundColor: theme.palette.deepPurple.accent1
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
            fontSize: '24px',
            maxWidth: '421px',
            lineHeight: '32px',
            color: theme.palette.primary.main
        },
        '& > p:nth-of-type(2)': {
            fontWeight: 400,
            fontSize: '14px',
            padding: '16px 0',
            maxWidth: '611px',
            lineHeight: '150%',
            color: theme.palette.athos.custom02
        },
        '& > button': {
            fontWeight: 400,
            fontSize: '14px',
            marginTop: '40px',
            borderRadius: '8px',
            background: theme.palette.primary.main,
            color: theme.palette.primary.contrastText
        }
    },
}));

export const RightContent = styled(Box)({
    padding: '20px 0',
    'img': {
        width: '494px',
        height: '100%'
    }
});
