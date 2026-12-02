import theme from '@/components/theme';
import { styled } from '@mui/material';
import CommonLink from '@/components/ui/common/link/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonAvatar from '@/components/ui/common/elements/data-display/Avatar';
import BasicMenu from '@/components/ui/common/elements/navigation/Menu/BasicMenu';
import CommonMenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItems';

export const MenuItem = styled(CommonMenuItem,
    {
        shouldForwardProp: (prop) => prop !== 'error' && prop !== 'isSelected',
    }
)<
    {
        error?: boolean,
        isSelected?: boolean
    }
>(
    (
        {
            error,
            isSelected
        }
    ) => (
        {
            gap: '16px',
            display: 'flex',
            alignItems: 'center',
            pointerEvents: isSelected ? 'none' : 'auto',
            background: isSelected ? theme.palette.deepPurple.accent1 : theme.palette.cyan.contrastText,
            borderBottom: `1px solid ${theme.palette.athos.custom08}`,
            '&&': {
                padding: '8px 16px',
                minHeight: 'max-content',
            },
            'svg': {
                width: '24px',
                height: '24px',
                marginRight: '0px',
                color: error ? theme.palette.dev.custom03 : theme.palette.blueGrey.light2,
            },
            '& p:nth-of-type(1)': {
                fontWeight: 500,
                fontSize: '14px',
                lineHeight: '21px',
                padding: '6px 0px',
                color: theme.palette.athos.custom02
            },
        }
    )
);

export const UserAccount = styled(Box)(({ }) => ({
    gap: '16px',
    display: 'flex',
    alignItems: 'center',
    '& .MuiAvatar-root': {
        width: '42px',
        height: '42px',
        fontSize: '14px',
        color: theme.palette.primary.contrastText,
        backgroundColor: theme.palette.primary.main,
        'svg': {
            marginRight: '0px'
        }
    },
    '&&& p:nth-of-type(1)': {
        padding: '0px',
        width: '180px',
        fontWeight: 600,
        fontSize: '16px',
        lineHeight: '24px',
        color: theme.palette.athos.custom02
    },
    '&&& p:nth-of-type(2)': {
        padding: '0px',
        width: '196px',
        fontWeight: 400,
        fontSize: '12px',
        lineHeight: '18px',
        color: theme.palette.athos.custom02
    },
}));

export const Menu = styled((BasicMenu))({
    '&& .MuiPaper-root': {
        width: '298px',
        boxShadow: 'none',
        maxHeight: 'none',
        margin: '18px 0 0 40px',
        border: `1px solid ${theme.palette.athos.custom08}`,
        'ul': {
            padding: '0px'
        },
        '& .MuiDivider-root': {
            margin: '0px'
        }
    }
});

export const Link = styled(CommonLink)({
    textDecoration: 'none'
});

export const Avatar = styled(CommonAvatar)({
    width: 32,
    height: 32,
    color: theme.palette.primary.main,
    backgroundColor: theme.palette.success.light
});
