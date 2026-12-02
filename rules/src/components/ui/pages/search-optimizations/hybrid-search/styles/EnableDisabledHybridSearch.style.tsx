import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '100%',
    padding: '24px 0'
});

export const DisableButton = styled(Box)({
    '&&& > button': {
        background: 'transparent',
        color: theme.palette.athos.custom05,
        borderColor: theme.palette.athos.custom05,
        '& > span': {
            marginBottom: '0',
            svg: {
                fill: theme.palette.athos.custom05
            }
        },
    }
});

export const Content = styled(Box)({
    width: '100%',
    '& > p': {
        fontSize: '24px',
        maxWidth: '700px',
        fontWeight: '500',
        lineHeight: '32px',
        marginBottom: '10px',
        color: theme.palette.primary.main
    },
    '& > div': {
        marginBottom: '40px',
        '& > p, span': {
            fontSize: '14px',
            maxWidth: '700px',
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
    },
    '& > button': {
        background: theme.palette.athos.custom05
    }
});

export const InfoSection = styled(Box)({
    gap: '16px',
    width: '100%',
    display: 'flex',
    margin: '0 auto',
    borderRadius: '8px',
    alignItems: 'flex-start',
    background: theme.palette.primary.contrastText,
    marginTop: '40px',

    '& > div': {
        width: '50%',
        padding: '24px',

        '& > div:first-of-type': {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
        },

        '& > div:first-of-type > p': {
            fontSize: '20px',
            fontWeight: '500',
            lineHeight: '160%',
            color: theme.palette.primary.main,
        },

        '& > p:last-of-type': {
            marginTop: '24px',
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '160%',
            color: theme.palette.athos.custom02,
        },
    },

    '& > div:nth-of-type(2)': {
        borderLeft: '1px solid #EBEBEB', // Color not in the palette 
    },
});
