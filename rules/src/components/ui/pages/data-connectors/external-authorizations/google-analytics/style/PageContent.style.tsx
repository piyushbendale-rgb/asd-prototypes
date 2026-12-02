import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonAccordion from '@/components/ui/common/elements/surface/Accordion';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const TabContentBox = styled(Box)({
    width: '100%',
    display: 'flex',
    flexWrap: 'wrap',
    padding: '16px 24px 5px',
    alignItems: 'flex-start',
    justifyContent: 'space-between'
});

// TODO: Check if we can move this to common component or global theme: Nethaji
export const Accordion = styled(CommonAccordion)({
    width: '100%',
    marginTop: '16px',
    borderRadius: '4px',
    border: '1px solid ' + theme.palette.athos.custom07,
    '& .MuiAccordionDetails-root': {
        padding: '0px'
    },
    '& .MuiAccordionSummary-content': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        'svg': {
            width: '24px',
            height: '24px',
            marginRight: '10px',
            color: theme.palette.deepOrange.dark4
        }
    },
    '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': {
        transform: 'none',
    },
    '&::before': {
        display: 'none',
    },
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
