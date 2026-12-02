import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonTabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const IntegrationInstructionsDialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ': not(.MuiDialog-paperFullScreen)': {
            margin: '10px',
            width: '896px',
            height: 'auto',
            maxWidth: '896px',
            minHeight: '537px',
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

export const TabContainer = styled(Box)({
    margin: '24px',
    padding: '16px',
    borderRadius: '8px',
    backgroundColor: theme.palette.athos.custom04
});

export const CodeArea = styled(Box)({
    padding: '16px',
    fontSize: '14px',
    overflow: 'auto',
    marginTop: '16px',
    maxHeight: '300px',
    borderRadius: '4px',
    color: theme.palette.athos.custom02,
    backgroundColor: theme.palette.athos.custom09
});

export const SMSCodeArea = styled(Box)({
    padding: '16px',
    fontSize: '14px',
    overflow: 'auto',
    marginTop: '16px',
    maxHeight: '150px',
    borderRadius: '4px',
    color: theme.palette.athos.custom02,
    backgroundColor: theme.palette.athos.custom09
});

export const CodeAreaTitle = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    '& > div > p': {
        display: 'flex',
        alignItems: 'center'
    }
});

export const Tabs = styled(CommonTabs)({
    padding: '16px 0 0 16px',
    borderBottom: `1px solid ${theme.palette.athos.custom07}`
});

export const AdminIcon = styled(Box)({
    marginLeft: '8px',
    alignItems: 'center',
    display: 'inline-flex',
    svg: {
        width: '16px',
        height: '16px',
        fill: theme.palette.deepOrange.dark4
    }
});
