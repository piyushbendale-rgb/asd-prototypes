import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiTabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const PageButtonContainer = styled(Box)({
    flexShrink: 0,
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    padding: '16px 24px',
    justifyContent: 'flex-end'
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
        color: theme.palette.greyColor.dark3,
        borderBottom: `2px solid ${theme.palette.greyColor.light3}`,
    },
    '& .MuiDialogContent-root': {
        padding: '0px'
    }
});

export const Tabs = styled(MuiTabs)({
    '& div[role="tablist"]': {
        flexWrap: 'wrap',
        gap: '12px 8px'
    }
});

export const TabHeader = styled(Box)({
    margin: '0px 24px',
    width: 'calc(100% - 40px)',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '& > div': {
        padding: 0
    },
});

export const TabContent = styled(Box)({
    margin: '0 auto',
    paddingTop: '16px',
    width: 'calc(100% - 40px)',
    '& > div': {
        padding: 0
    }
});
