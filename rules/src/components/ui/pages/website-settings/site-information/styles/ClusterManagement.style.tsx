import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const Container = styled(Box)({
    margin: '10px 24px',
    borderRadius: '10px',
    width: 'calc(100% - 48px)',
    background: theme.palette.red.contrastText,
    border: `1px solid ${theme.palette.athos.custom08}`
});

export const TabContentBox = styled(Box)({
    width: '100%',
    display: 'flex',
    padding: '16px 24px 5px',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    '& > div:nth-of-type(1)': {
        padding: '0 10px 12px 0',
        '& > :first-of-type': {
            width: '100%',
            fontSize: '16px',
            fontWeight: '500',
            lineHeight: '28px',
            color: theme.palette.primary.main,
        },
        '& > :nth-of-type(2)': {
            width: '100%',
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '22px',
            color: theme.palette.athos.custom02
        }
    },
    '& div:nth-of-type(2)': {
        button: {
            minWidth: ' 140px',
            color: theme.palette.red.dark2,
            borderColor: theme.palette.red.dark2,
            '&:hover': {
                background: theme.palette.red.dark2,
                color: theme.palette.red.contrastText
            }
        }
    },
});

export const ClusterContent = styled(Box)({
    padding: '12px',
    display: 'block',
    '& > p': {
        width: '100%',
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '28px',
        marginBottom: '10px',
        color: theme.palette.athos.custom02
    },
});

export const DoneIcon = styled(Box)({
    gap: '4px',
    display: 'flex',
    fontWeight: 600,
    fontSize: '14px',
    lineHeight: '150%',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.palette.primary.main,
    svg: {
        width: '16px',
        height: '16px'
    }
});

export const ClusterItem = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isSelected'
})<
    {
        isSelected: boolean;
    }
>((
    {
        isSelected
    }
) => (
    {
        width: '100%',
        padding: '10px',
        display: 'flex',
        minHeight: '40px',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: isSelected ? '#E8F1FE' : theme.palette.red.contrastText, //TODO: Color not in pallatte
        '&:hover, &:nth-of-type(odd):hover': {
            background: '#E8F1FE' //TODO: Color not in pallatte
        },
        '& div:nth-of-type(1)': {
            fontWeight: 400,
            fontSize: '14px',
            lineHeight: '150%',
            color: isSelected ? theme.palette.primary.main : '#737670' //TODO: Color not in pallatte
        },
        '&:nth-of-type(odd)': {
            background: isSelected ? '#E8F1FE' : theme.palette.dev.custom05 //TODO: Color not in pallatte
        },
    }
));

export const Dialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ': not(.MuiDialog-paperFullScreen)': {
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

