import { Box } from '@mui/material';
import styled from '@emotion/styled';
import theme from '@/components/theme';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const Container = styled(Box)(
    {
        gap: '24px',
        display: 'grid',
        alignItems: 'flex-start',
        padding: '24px 24px 120px 24px',
        gridTemplateColumns: 'repeat(3, 1fr)'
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
            gap: '16px',
            width: '100%',
            padding: '16px',
            display: 'flex',
            fontSize: '14px',
            fontWeight: '500',
            borderRadius: '4px',
            alignItems: 'center',
            cursor: disabled ? 'not-allowed' : 'pointer',
            color: active ? theme.palette.athos.custom03 : theme.palette.athos.custom02,
            backgroundColor: active ? 'rgba(33, 150, 243, 0.08)' : 'inherit',  //TODO: color not available in palette
            border: `1px solid ${active ? theme.palette.athos.custom03 : '#D2DEEB'}`, //TODO: color not available in palette
            '&:hover': {
                color: theme.palette.athos.custom03,
                backgroundColor: 'rgba(33, 150, 243, 0.08)',
                border: `1px solid ${theme.palette.athos.custom03}`,
            },
            'img': {
                height: '36px',
                width: '36px'
            },
        }
    )
);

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
