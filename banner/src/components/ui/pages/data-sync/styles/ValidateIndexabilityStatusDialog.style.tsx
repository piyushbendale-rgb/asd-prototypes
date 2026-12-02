import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const Dialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        '&:not(.MuiDialog-paperFullScreen)': {
            margin: '10px',
            width: '896px',
            height: 'auto',
            maxWidth: '896px',
            overflowX: 'hidden',
            maxHeight: 'calc(100% - 10px)'
        }
    },
    '& .MuiDialogTitle-root': {
        width: '896px',
        display: 'flex',
        fontSize: '20px',
        fontWeight: '500',
        lineHeight: '32px',
        padding: '24px 32px',
        alignItems: 'flex-start',
        color: theme.palette.primary.main,
        borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    },
    '& .MuiDialogContent-root': {
        padding: '0px'
    }
});

export const StepContainer = styled(Box)({
    gap: '8px',
    display: 'grid',
    padding: '16px 32px 32px',
    gridTemplateColumns: 'repeat(2, 1fr)'
});

export const StepTile = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'stepComplete',
    }
)<
    {
        stepComplete: boolean,
    }
>((
    {
        stepComplete
    }
) => (
    {
        gap: '12px',
        display: 'flex',
        minHeight: '57px',
        borderRadius: '8px',
        alignItems: 'center',
        padding: '4px 16px 4px 8px',
        backgroundColor: stepComplete ? theme.palette.athos.contrastText : '#FFF3E0', // TODO: Color not available in palette
        border: stepComplete ? `1px solid ${theme.palette.athos.custom08}` : '1px solid rgba(239, 108, 0, 0.30)', // TODO: Color not available in palette
        'div:nth-of-type(1)': {
            svg: {
                top: '-4px',
                width: '18px',
                height: '18px',
                position: 'relative',
                color: stepComplete ? theme.palette.lightGreen.dark2 : theme.palette.orange.dark3
            }
        },
        'p:nth-of-type(1)': {
            fontWeight: '500',
            fontSize: '14px',
            lineHeight: '21px',
            color: theme.palette.primary.main
        },
        'p:nth-of-type(2)': {
            fontWeight: '400',
            fontSize: '12px',
            lineHeight: '18px',
            color: theme.palette.primary.main
        },
    }
));

export const TopStatus = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'stepComplete',
    }
)<
    {
        stepComplete: boolean,
    }
>((
    {
        stepComplete
    }
) => (
    {
        b: {
            marginRight: '8px'
        },
        display: 'flex',
        fontSize: '14px',
        minHeight: '46px',
        fontWeight: '500',
        lineHeight: '18px',
        alignItems: 'center',
        padding: '12px 32px',
        color: theme.palette.greyColor.dark2,
        backgroundColor: stepComplete ? theme.palette.athos.custom04 : '#FFF3E0', // TODO: Color not available in palette
    }
));
