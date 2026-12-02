import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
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
        padding: '0px',

    }
});

export const SectionTitle = styled(Typography)({
    fontSize: '16px',
    fontWeight: '500',
    color: theme.palette.primary.main
});

export const SectionSubtitle = styled(Typography)({
    fontSize: '12px',
    fontWeight: '400',
    marginBottom: '8px',
    whiteSpace: 'normal',
    color: theme.palette.athos.custom02
});

export const Section = styled(Box)({
    display: 'flex',
    padding: '16px',
    flexDirection: 'column',
    justifyContent: 'space-between',
    '&& .MuiFormControlLabel-label': {
        fontSize: '14px',
        fontWeight: '600',
        color: theme.palette.black.light,
    },
});

export const Triggers = styled(Box)({
    marginTop: '8px',
    svg: {
        cursor: 'pointer'
    }
});

export const ButtonContainer = styled(Box)({
    width: '100%',
    minHeight: '28px',
    textAlign: 'center',
    margin: '16px auto 0 auto'
});
