import theme from '@/components/theme';
import { styled } from '@mui/material';
import AlertDialog from '@/components/ui/common/elements/feedback/Dialog/AlertDialog';

const ActionDialog = styled(AlertDialog,
    {
        shouldForwardProp: (prop) => prop !== 'isAdmin'
    }
)<
    {
        isAdmin?: boolean
    }
>(
    (
        {
            isAdmin
        }
    ) => (
        {
            '&&': {
                '.MuiPaper-root': {
                    width: '384px',
                    borderRadius: '0px',
                },
                '.MuiDialogTitle-root': {
                    fontWeight: '500',
                    padding: '35px 35px 10px 35px'
                },
                '.MuiDialogContent-root': {
                    gap: '0px',
                    display: 'flex',
                    fontSize: '14px',
                    fontWeight: '400',
                    lineHeight: '22px',
                    alignSelf: 'stretch',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    padding: '10px 35px 10px',
                    color: theme.palette.black.dark4
                },
                '.MuiDialogActions-root': {
                    padding: '30px 35px',
                    '.MuiButton-contained': {
                        backgroundColor: isAdmin ? theme.palette.deepOrange.dark4 : '',
                    }
                }
            }
        }
    )
);

export default ActionDialog;
