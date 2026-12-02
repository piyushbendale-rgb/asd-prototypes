import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const SectionTitle = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    color: theme.palette.primary.main,
});

export const SectionSubtitle = styled(Typography)({
    fontSize: '13px',
    fontWeight: '400',
    whiteSpace: 'normal',
    color: theme.palette.athos.custom02,
});

export const Section = styled(Box)({
    gap: '8px',
    width: '100%',
    display: 'flex',
    padding: '16px',
    flexDirection: 'column',
    'p:first-of-type': {
        width: '50%'
    },
    '& .MuiInputAdornment-root': {
        'svg': {
            width: '16px',
            height: '16px',
            cursor: 'pointer',
            marginRight: '8px',
        },
    },
    'input': {
        fontSize: '14px',
        color: theme.palette.greyColor.dark2,
    },
});

export const Dialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ':not(.MuiDialog-paperFullScreen)': {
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

export const AddButton = styled(Button)({
    margin: '8px auto',
    width: 'max-content'
});

export const DialogPreview = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ':not(.MuiDialog-paperFullScreen)': {
            margin: '10px',
            width: 'auto',
            height: 'auto',
            maxWidth: '896px',
            minWidth: '500px',
            overflowX: 'hidden',
            maxHeight: 'calc(100% - 10px)'
        }
    },
    '& .MuiDialogTitle-root': {
        width: '100%',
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
        width: '100%',
        display: 'flex',
        padding: '10px',
        alignItems: 'flex-start',
        justifyContent: 'center',
    }
});
