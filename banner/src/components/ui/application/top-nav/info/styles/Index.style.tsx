import theme from '@/components/theme';
import { styled } from '@mui/material';
import CommonPopover from '@/components/ui/common/elements/utils/Popover';
import CommonButton from '@/components/ui/common/elements/input/Button/Index';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const Dialog = styled(CommonDialog)(({ }) => ({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ':not(.MuiDialog-paperFullScreen)': {
            width: '100%',
            height: 'auto',
            margin: '10px',
            maxWidth: '896px',
            overflowX: 'hidden',
            maxHeight: 'calc(100% - 10px)',
        },

        'div:first-of-type': {
            'button': {
                top: '18px',
                width: '24px',
                right: '24px',
                height: '24px',
            }
        }
    },
    '& .MuiDialogTitle-root': {
        width: '100%',
        display: 'flex',
        fontSize: '20px',
        fontWeight: '600',
        lineHeight: '32px',
        padding: '14px 24px',
        alignItems: 'flex-start',
        color: theme.palette.greyColor.dark2,
        borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    },
    '& .MuiDialogContent-root': {
        padding: '16px 0',
    },
}));

export const Popover = styled(CommonPopover)({
    '& .MuiPopover-paper': {
        width: '964px',
        borderRadius: 0,
        marginTop: '13px',
        border: `1px solid ${theme.palette.athos.custom08}`,
        backgroundColor: theme.palette.primary.contrastText,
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
>((
    {
        active
    }
) => (
    {
        backgroundColor: active ? theme.palette.deepPurple.accent1 : 'inherit',
        '&&& p': {
            color: `${theme.palette.deepOrange.dark4} !important`
        },
        svg: {
            fill: theme.palette.deepOrange.dark4
        }
    }
));
