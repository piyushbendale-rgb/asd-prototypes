import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';

export const Container = styled(Box)({
    display: 'flex',
    marginBottom: '16px',
    alignItems: 'center',
    justifyContent: 'space-between',
    '& div:nth-of-type(1)': {
        fontWeight: 600,
        color: theme.palette.athos.main,
        display: 'flex',
        alignItems: 'center',
        gap: '4px'
    },
    '& div:nth-of-type(2)': {
        display: 'flex',
        gap: '12px',
        button: {
            minWidth: '40px',
            minHeight: '40px',
            svg: {
                width: '16px',
                height: '16px'
            }
        }
    }
});

export const Header = styled(Box)({
    display: 'flex',
    padding: '16px 8px',
    alignItems: 'flex-end',
    borderBottom: '1px solid',
    justifyContent: 'space-between',
    borderColor: theme.palette.athos.custom07,
    '& div:nth-of-type(1)': {
        '& div:first-of-type': {
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            marginBottom: '10px',
            '& p:nth-of-type(1)': {
                fontWeight: 600,
                color: theme.palette.athos.main
            },
        },

        '& p:nth-of-type(1)': {
            fontWeight: 500,
            fontSize: '14px',
            color: theme.palette.athos.custom02,
        }
    },
    '& div:nth-of-type(2)': {
        label: {
            marginRight: '10px'
        }
    }
});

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

export const StyledIconButton = styled(IconButton)({
    background: theme.palette.athos.custom07,
    borderRadius: '4px'
});
