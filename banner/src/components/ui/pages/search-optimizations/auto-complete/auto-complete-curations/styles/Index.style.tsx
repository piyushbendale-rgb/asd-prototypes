import theme from '@/components/theme';
import { styled } from '@mui/material';
import MuiBox from '@/components/ui/common/elements/layout/Box';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const TabContentBox = styled(MuiBox)({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    '& > :first-of-type': {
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
            maxWidth: 'max-content',
            color: theme.palette.athos.custom02
        }
    }
});

export const PageButtonContainer = styled(MuiBox)({
    flexShrink: 0,
    width: '100%',
    height: '68px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    borderTop: `1px solid ${theme.palette.athos.custom08}`,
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
