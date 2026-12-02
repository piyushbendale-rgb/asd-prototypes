import theme from '@/components/theme';
import { styled } from '@mui/material/styles';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    display: 'flex',
    padding: '24px',
    minHeight: '398px',
    borderRadius: '8px',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(253deg, #F2F3FB  54.54%, #F2FBF8 202.64%)', //TODO: Not available in pallete
});

export const ImageBlock = styled(Box)({
    width: '50%',
    img: {
        height: '100%',
        maxWidth: '100%'
    }
});

export const Content = styled(Box)({
    width: '50%',
    display: 'block',
    maxWidth: '258px',
    '& > p:nth-of-type(1)': {
        fontSize: '20px',
        fontWeight: '500',
        lineHeight: '28px',
        marginBottom: '24px',
        color: theme.palette.athos.main
    },
    '& > p:nth-of-type(2)': {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '20px',
        marginBottom: '24px',
        color: theme.palette.athos.main
    },
    button: {
        background: theme.palette.athos.main
    }
});
