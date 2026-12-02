import theme from '@/components/theme';
import { styled } from '@mui/material';
import MuiLink from '@/components/ui/common/link/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiTextField from '@/components/ui/common/elements/input/TextField';
import MuiTabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';
import MuiListItem from '@/components/ui/common/elements/data-display/List/ListItem';

export const Dialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '16px',
        ': not(.MuiDialog-paperFullScreen)': {
            margin: '10px',
            width: '567px',
            height: 'auto',
            maxWidth: '567px',
            overflowX: 'hidden',
            maxHeight: 'calc(100% - 10px)'
        }
    }
});

export const Container = styled(Box)({
    padding: '24px',
    '&& > div:nth-of-type(2)': {
        boxShadow: 'none',
        width: '100% !important',
        inset: 'unset !important',
        transform: 'none !important',
        position: 'static !important',
        '& > div': {
            padding: '8px',
            overflowY: 'auto',
            boxShadow: 'none',
            maxHeight: '350px',
            minHeight: '350px',
            overflow:  'auto',
            borderRadius: '8px',
            background: theme.palette.athos.custom04,
            '& ul': {
                padding: '0',
                maxHeight: '100%',
                '& > li  .MuiListSubheader-root': {
                    lineHeight: '32px',
                    padding: '8px 16px',
                    textTransform: 'uppercase',
                    color: theme.palette.deepPurple.light2,
                    background: theme.palette.athos.custom04
                }
            }
        }
    }
});

export const NoResult = styled(Box)({
    display: 'flex',
    fontSize: '14px',
    fontWeight: '700',
    padding: '0 10px',
    minHeight: '350px',
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.palette.greyColor.dark2,
});

export const TextField = styled(MuiTextField)({
    marginBottom: '8px',
    '&& > div:nth-of-type(1)': {
        height: '40px',
        padding: '8px 12px',
        borderRadius: '8px',
        background: theme.palette.primary.contrastText,
        border: `1px solid ${theme.palette.athos.custom08}`,
        '&:before, &:after': {
            display: 'none'
        },
        svg: {
            fill: theme.palette.greyColor.light
        },
        input: {
            padding: '0'
        }
    }
});

export const FilterTabs = styled(MuiTabs)({
    padding: '8px 0',
    borderRadius: '8px',
    marginBottom: '8px',
    background: theme.palette.primary.contrastText,
    '&& .Mui-disabled': {
        opacity: 0.25
    },
    '&& .MuiTabScrollButton-root': {
        width: '24px',
    },
    '&& .MuiTabs-flexContainer': {
        padding: '0',
        button: {
            padding: '8px 12px',
            borderRadius: '8px',
            minWidth: 'max-content',
            color: theme.palette.greyColor.dark2,
            '&:hover': {
                backgroundColor: theme.palette.blueGreylight5
            },
            '&.Mui-selected': {
                color: theme.palette.primary.main
            }
        }
    }
});

export const Link = styled(MuiLink,
    {
        shouldForwardProp: (prop) => prop !== 'isDisableMenu',
    }
)<
    {
        isDisableMenu: boolean;
    }
>((
    {
        isDisableMenu
    }
) => (
    {
        opacity: '1',
        cursor: isDisableMenu ? 'not-allowed' : 'pointer',
        li: {
            cursor: isDisableMenu ? 'not-allowed !important' : 'pointer'
        }
    }
));

export const ListItem = styled(MuiListItem)({
    borderRadius: '8px',
    padding: '8px 16px !important',
    '&&.Mui-focused': {
        backgroundColor: 'rgba(0,0,0,0.04)'
    },
    svg: {
        width: '16px',
        height: ' 100%',
        marginRight: '12px',
        color: theme.palette.deepPurple.light2,
    },
    span: {
        fontSize: '14px',
        fontWeight: '500',
        color: theme.palette.athos.custom02,
    }
});

export const CloseIcon = styled(Box)({
    display: 'flex',
    cursor: 'pointer',
    alignItems: 'center',
    justifyContent: 'center'
});

export const AdminIcon = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    svg: {
        width: '16px',
        height: '16px',
        fill: theme.palette.deepOrange.dark4
    }
});
