import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';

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

export const StyledNote = styled(Box)({
    padding: '12px 32px',
    borderRadius: '4px',
    fontSize: '14px',
    background: theme.palette.athos.custom07
});

export const StyledIconButton = styled(IconButton)({
    borderRadius: '4px',
    background: theme.palette.athos.custom07,
});

export const InfoTitle = styled('span')({
    color: theme.palette.athos.custom03
});

export const InfoContainer = styled(Box)({
    margin: '24px 24px 0px 32px',
    fontSize: '14px',
    borderRadius: '4px',
    background: theme.palette.athos.custom07,
    padding: '12px 32px'
});

export const ChooseFileBox = styled(Box)({
    padding: '12px 32px',
    '& > :first-of-type': {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        '& > p:nth-of-type(1)': {
            maxWidth: '200px',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            color: theme.palette.athos.custom02,
        }
    }
});

export const Container = styled(Box)({
    margin: '24px 32px',
    '& > p:nth-of-type(1)': {
        fontSize: '16px',
        color: theme.palette.athos.main,
    },
    '& div': {
        margin: '12px 0px',
        '& > p:nth-of-type(1)': {
            fontSize: '16px',
            color: theme.palette.athos.main
        },
        '& > p:nth-of-type(2)': {
            fontSize: '14px',
        },
    }
});

export const ConfirmDialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ': not(.MuiDialog-paperFullScreen)': {
            margin: '10px',
            width: '600px',
            height: 'auto',
            maxWidth: '600px',
            overflowX: 'hidden',
            maxHeight: 'calc(100% - 10px)'
        }
    },
    '& .MuiDialogTitle-root': {
        width: '600px',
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
