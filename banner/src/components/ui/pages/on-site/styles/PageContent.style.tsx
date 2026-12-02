import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MarketingBG from '@/assets/images/nlp-background.png';

export const Container = styled(Box)({
    width: '100%',
    borderRadius: 8,
    padding: '32px',
    margin: '0 24px',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundImage: `url(${MarketingBG.src})`
});

export const Content = styled(Box)({
    width: '100%',
    '& > p': {
        fontSize: '24px',
        maxWidth: '500px',
        fontWeight: '500',
        lineHeight: '32px',
        marginBottom: '10px',
        color: theme.palette.primary.main
    },
    '& > div': {
        marginBottom: '40px',
        '& > p, span': {
            fontSize: '14px',
            maxWidth: '500px',
            fontWeight: '400',
            lineHeight: '22px',
            marginBottom: '10px',
            color: theme.palette.athos.custom02,
        },
        '& > span': {
            display: 'inline-block',
            '&  div': {
                display: 'inline-block'
            }
        }
    }
});

export const InfoSection = styled(Box)({
    gap: '16px',
    width: '100%',
    display: 'flex',
    margin: '0 auto',
    borderRadius: '8px',
    padding: '36px 24px',
    alignItems: 'flex-start',
    background: theme.palette.primary.contrastText,
    '& div:nth-of-type(1)': {
        width: '49%',
        padding: '12px 24px',
        p: {
            fontSize: '16px',
            maxWidth: '556px',
            fontWeight: '500',
            lineHeight: '150%',
            color: theme.palette.primary.main,
        }
    },
    '& div:nth-of-type(2)': {
        width: '49%',
        padding: '12px 24px',
        borderLeft: '1px solid #EBEBEB', // Color not in the palette 
        p: {
            fontSize: '14px',
            fontWeight: '500',
            marginLeft: '15px',
            lineHeight: '150%',
            display: 'list-item',
            listStyleType: 'disc',
            color: theme.palette.athos.custom02
        }
    }
});
