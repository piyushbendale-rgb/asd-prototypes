import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const Container = styled(Box)({
    minHeight: '300px'
});

export const WrapperLink = styled(Box)({
    display: 'inline',
    button: {
        height: 'auto',
        lineHeight: 'normal',
        textDecoration: 'underline'
    }
});

export const Wrapper = styled(Box)({
    button: {
        marginRight: 0,
        '& .MuiButton-startIcon': {
            display: 'none'
        }
    }
});

export const Section = styled(Box)({
    padding: '12px 24px',
    '& > div': {
        flexWrap: 'wrap',
        flexDirection: 'row',
        '& > div': {
            width: '49%'
        }
    }
});

export const BackButton = styled(Box)({
    gap: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    svg: {
        width: '18px',
        height: '18px'
    }
});

export const SectionTitle = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    paddingBottom: '8px',
    color: theme.palette.primary.main,
});

export const SectionSubtitle = styled(Typography)({
    fontSize: '12px',
    fontWeight: '400',
    whiteSpace: 'normal',
    paddingBottom: '16px',
    color: theme.palette.athos.custom02,
    a: {
        div: {
            display: 'inline'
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
