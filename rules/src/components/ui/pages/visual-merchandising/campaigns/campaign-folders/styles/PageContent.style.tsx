import theme from '@/components/theme';
import { styled } from '@mui/material/styles';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiPopper from '@/components/ui/common/elements/utils/Popper';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CommonButton from '@/components/ui/common/elements/input/Button/Index';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const Title = styled(Typography)({
    width: '100%',
    display: 'flex',
    fontSize: '16px',
    fontWeight: '600',
    alignItems: 'flex-start',
    color: theme.palette.greyColor.dark2,
});

export const Header = styled(Box)({
    display: 'flex',
    flexDirection: 'row',
    padding: '8px 16px',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    'svg': {
        cursor: 'pointer'
    },
    'div': {
        gap: '16px',
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        'svg': {
            width: '16px',
            height: '16px'
        }
    },
    button: {
        fontWeight: '400',
        color: theme.palette.athos.custom03,
    }
});

export const Popper = styled(MuiPopper)({
    zIndex: '99',
    width: '521px',
    marginTop: '8px !important',
    backgroundColor: theme.palette.primary.contrastText,
    border: '1px solid ' + theme.palette.athos.custom08,
    '&&& .MuiAutocomplete-popper': {
        width: '100% !important'
    }
});

export const Button = styled(CommonButton,
    {
        shouldForwardProp: (prop) => prop !== 'active',
    }
)<
    {
        active?: boolean;
    }
>(
    (
        {
            active
        }
    ) => (
        {
            border: 'none',
            color: theme.palette.athos.custom02,
            backgroundColor: active ? theme.palette.blueGrey.light5 : theme.palette.athos.custom04,
            '&:hover': {
                border: 'none',
                color: active ? theme.palette.primary.main : theme.palette.athos.custom02,
                backgroundColor: active ? theme.palette.blueGrey.light5 : theme.palette.athos.custom04
            }
        }
    )
);

export const Dialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ':not(.MuiDialog-paperFullScreen)': {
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
