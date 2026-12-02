import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const Section = styled(Box)({
    padding: '16px 2px',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '& > div:nth-of-type(1)': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        p: {
            fontWeight: 600,
            color: theme.palette.athos.main
        }
    },
    '& > div:nth-of-type(2)': {
        marginTop: '16px'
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

export const BannerHeader = styled(Box)({
    position: 'relative',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '12px',

    '& > .MuiTypography-root': {
        flex: 1,
        marginBottom: '8px',
    },

    '& > .MuiButton-root': {
        padding: 0,
        minWidth: 'auto',
        alignItems: 'flex-start',
    },
});
