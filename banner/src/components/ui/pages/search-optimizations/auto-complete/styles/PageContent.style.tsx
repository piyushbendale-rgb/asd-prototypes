import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const PageContainer = styled(Box)({
    width: '100%',
    '& > :first-of-type': {
        width: 'auto',
        marginInline: '24px',
        borderBottom: `1px solid ${theme.palette.athos.custom08}`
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

export const Section = styled(Box)({
    borderRadius: '4px',
    marginBottom: '16px',
    border: `1px solid ${theme.palette.athos.custom08}`,
});

export const SubSection = styled(Box)({
    padding: '8px 8px 0 8px',
    borderRadius: '4px',
    marginBottom: '16px',
    background: theme.palette.primary.contrastText,
    border: `1px solid ${theme.palette.athos.custom07}`
});

export const SubSectiontabs = styled(Box)({
    padding: '8px 24px',
    marginBottom: '16px',
    background: theme.palette.primary.contrastText,
    borderTop: `1px solid ${theme.palette.athos.custom07}`
});

export const TabContentBox = styled(Box)({
    width: '100%',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    '& > :first-of-type': {
        '& > :first-of-type': {
            width: '100%',
            fontSize: '14px',
            fontWeight: '500',
            lineHeight: '22px',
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
