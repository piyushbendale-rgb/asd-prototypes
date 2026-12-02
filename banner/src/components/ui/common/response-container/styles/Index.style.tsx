import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const Dialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        ':not(.MuiDialog-paperFullScreen)': {
            width: '600px',
            height: '600px',
            maxWidth: '600px',
            overflowX: 'hidden',
            ' @media(max-height: 750px)': {
                height: '430px',
            }
        }
    },
    '& .MuiDialogTitle-root': {
        width: '600px',
        display: 'flex',
        fontSize: '20px',
        fontWeight: '500',
        lineHeight: '32px',
        padding: '29px 32px',
        alignItems: 'flex-start',
        color: theme.palette.greyColor.dark3,
        borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    },
    '& .MuiDialogContent-root': {
        padding: '0px',
        background: theme.palette.greyColor.light4,
    },
    '& .MuiDialogActions-root': {
        padding: '32px'
    }
});

export const ErrorBox = styled(Box)({
    '& > :first-of-type': {
        '& span': {
            fontSize: '14px',
            fontWeight: '500',
            lineHeight: '1.5',
            lineBreak: 'auto',
            color: theme.palette.athos.custom05,
            '& span': {
                paddingRight: '2px',
                color: theme.palette.athos.custom05,
            }
        }
    }
});

export const Container = styled(Box)({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
});

export const SeeMoreButton = styled(Button)({
    color: theme.palette.athos.custom05,
    border: `1px solid ${theme.palette.athos.custom05}`
});
