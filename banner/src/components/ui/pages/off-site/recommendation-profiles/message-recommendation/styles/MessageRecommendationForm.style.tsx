import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const StepTitle = styled(Typography)({
    fontWeight: 600,
    padding: '24px 0px',
    display: 'inline-block',
    color: theme.palette.athos.custom02
});

export const StepValue = styled(Typography)({
    fontWeight: 600,
    marginLeft: '4px',
    display: 'inline-block',
    color: theme.palette.athos.custom03
});

export const StepContainer = styled(Box)({
    display: 'flex',
    marginBlock: '16px',
    alignItems: 'center',
    justifyContent: 'space-between'
});

export const Container = styled(Box)({
    paddingInline: '24px'
});

export const BodyWrapper = styled(Box)({
    height: '100%',
    display: 'flex',
    flexDirection: 'column'
});

export const ErrorText = styled(Typography)({
    fontWeight: 400,
    fontSize: '14px',
    margin: '10px 0',
    display: 'block',
    color: theme.palette.error.main
});

export const StyledBody = styled(Box)({
    flex: 1,
    minHeight: 0,
    display: 'flex',
    overflow: 'hidden',
    flexDirection: 'column',
    '[data-dialog="body"]': {
        flex: 1,
        minHeight: 0,
        height: 'auto',
        maxHeight: 'none',
        overflow: 'hidden',
        paddingInline: '0px',
    },
});

export const TestPreviewDialog = styled(CommonDialog)({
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
        color: theme.palette.greyColor.dark3,
        borderBottom: `2px solid ${theme.palette.greyColor.light3}`
    },
    '& .MuiDialogContent-root': {
        padding: '0px'
    }
});
