import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const Dialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ': not(.MuiDialog-paperFullScreen)': {
            margin: '10px',
            width: '896px',
            height: '680px',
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
        alignItems: 'flex-start',
        padding: '24px 80px 24px 32px',
        color: theme.palette.primary.main,
        borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    },
    '& .MuiDialogContent-root': {
        padding: '0px'
    }
});

export const Title = styled(Typography)({
    fontWeight: 400,
    fontSize: '14px',
    padding: '4px 0',
    lineHeight: '40px',
    color: `${theme.palette.greyColor.dark}`,
});

export const Wrapper = styled(Box)({
    '&&& .MuiTableContainer-root': {
        maxHeight: 'initial !important'
    }
});

export const TabsContainer = styled(Box)(({ theme }) => ({
    gap: '8px',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '&& div:first-of-type': {
        'button': {
            top: '0'
        }
    }
}));

export const ViewMore = styled(Box)(({ theme }) => ({
    fontSize: '14px',
    cursor: 'pointer',
    fontWeight: '400',
    lineHeight: '20px',
    minWidth: '100px',
    margin: '10px 0',
    textDecorationLine: 'underline',
    color: theme.palette.accent1.main
}));

export const IconWrapper = styled(Box)({
    display: 'inline',
    svg: {
        width: '18px',
        path: {
            fill: theme.palette.athos.custom03
        }
    }
});

export const TabWithIcon = styled(Tab)({
    flexDirection: 'row',
    svg: {
        width: '16px',
        height: '16px',
        fill: theme.palette.deepOrange.dark4
    }
});
