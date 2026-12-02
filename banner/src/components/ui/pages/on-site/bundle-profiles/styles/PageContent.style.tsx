import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const PageButtonContainer = styled(Box)({
    flexShrink: 0,
    width: '100%',
    display: 'flex',
    padding: '16px 24px',
    alignItems: 'flex-start',
    justifyContent: 'space-between'
});

export const Dialog = styled(CommonDialog)(
    {
        '& .MuiDialog-paper': {
            borderRadius: '0px',
            ': not(.MuiDialog-paperFullScreen)': {
                width: '100%',
                margin: '10px',
                height: '90vh',
                maxWidth: '95%',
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
            color: theme.palette.greyColor.dark3,
            borderBottom: `1px solid ${theme.palette.greyColor.light3}`
        },
        '& .MuiDialogContent-root': {
            padding: '0px',
            '& form': {
                height: '100%',
                display: 'flex',
                flexDirection: 'column'
            }
        },
        '& .MuiDialog-container': {
            alignItems: 'center'
        }
    });

export const TableTitle = styled(Box)({
    fontWeight: 600,
    padding: '24px 0 0 0',
    color: theme.palette.primary.main
});

export const MarketingContainer = styled(Box)({
    width: '100%',
    marginTop: '15px',
    marginInline: '24px'
});
