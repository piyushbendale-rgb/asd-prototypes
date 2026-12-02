import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '100%',
    padding: '24px 0'
});

export const Content = styled(Box)({
    width: '100%',
    padding: '40px 0',
    '& > div': {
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
        },
        '& > span': {
            display: 'inline-block',
            '& div': {
                display: 'inline-block'
            }
        }
    },
    '& > button': {
        background: theme.palette.athos.custom05
    }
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

export const SessionLimitContainer = styled(Box)({
    width: '100%',
    border: '1px solid #D2DEEB', // TODO: Color not available in palette
    margin: '10px 0',
    borderRadius: '12px',
    overflow: 'hidden',
    '& > p:first-of-type': {
        fontSize: '14px',
        fontWeight: 500,
        lineHeight: '150%',
        color: theme.palette.primary.main,
        padding: '16px',
        borderBottom: '1px solid #D2DEEB' // TODO: Color not available in palette
    }
});
