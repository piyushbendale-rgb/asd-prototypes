import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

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

export const Container = styled(Box)(
    {
        gap: '24px',
        display: 'grid',
        alignItems: 'flex-start',
        padding: '24px 24px 120px 24px',
        gridTemplateColumns: 'repeat(3, 1fr)',
    }
);

export const Connector = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'active' && prop !== 'disabled',
})<
    {
        active?: boolean,
        disabled?: boolean

    }
>(
    (
        {
            active,
            disabled
        }
    ) => (
        {
            width: '100%',
            borderRadius: '4px',
            backgroundColor: active ? 'rgba(33, 150, 243, 0.08)' : 'inherit',
            border: `1px solid ${active ? theme.palette.athos.custom03 : '#D2DEEB'}`, //TODO: color not available in palette
            color: active ? theme.palette.athos.custom03 : theme.palette.athos.custom02,
            padding: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            fontSize: '14px',
            cursor: disabled ? 'not-allowed' : 'pointer',
            fontWeight: '500',
            '&:hover': {
                color: theme.palette.athos.custom03,
                backgroundColor: 'rgba(33, 150, 243, 0.08)',
                border: `1px solid ${theme.palette.athos.custom03}`
            },
            'div': {
                height: '36px',
                width: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            },
            'img': {
                height: '100%',
                width: '100%'
            }
        }
    )
);
