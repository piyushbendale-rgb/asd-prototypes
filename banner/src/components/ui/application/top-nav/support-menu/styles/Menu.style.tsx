import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonAvatar from '@/components/ui/common/elements/data-display/Avatar';
import BasicMenu from '@/components/ui/common/elements/navigation/Menu/BasicMenu';
import CommonMenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItems';
import CommonIconButton from '@/components/ui/common/elements/input/Button/IconButton';

export const MenuItem = styled(CommonMenuItem,
    {
        shouldForwardProp: (prop) => prop !== 'error',
    }
)<
    {
        error?: boolean
    }
>(
    (
        {
            error
        }
    ) => (
        {
            gap: '16px',
            display: 'flex',
            alignItems: 'center',
            '&&': {
                minHeight: 'max-content'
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
                padding: '8px 0px 8px 0px',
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
        color: theme.palette.primary.contrastText,
        backgroundColor: theme.palette.primary.main,
        'svg': {
            marginRight: '0px'
        }
    },
    '& p:nth-of-type(1)': {
        padding: '0px',
        fontWeight: 600,
        fontSize: '16px',
        lineHeight: '28px',
        color: theme.palette.athos.custom02,
    },
    '& p:nth-of-type(2)': {
        padding: '0px',
        fontWeight: 400,
        fontSize: '12px',
        lineHeight: '20px',
        color: theme.palette.athos.custom02,
    },
}));

export const Loader = styled(Box)({
    span: {
        width: '24px !important',
        height: '24px !important',
        color: theme.palette.black.light2,
        svg: {
            width: '24px !important',
            height: '24px !important',
        }
    }
});

export const Avatar = styled(CommonAvatar)({
    width: 32,
    height: 32,
    color: theme.palette.primary.main,
    backgroundColor: theme.palette.success.light
});

export const Menu = styled((BasicMenu))({
    '&& .MuiPaper-root': {
        width: '298px',
        boxShadow: 'none',
        margin: '22px 0 0 80px',
        border: `1px solid ${theme.palette.athos.custom08}`,
        'ul': {
            padding: '0px'
        },
        '& .MuiDivider-root': {
            margin: '0px'
        },
        'a': {
            textDecoration: 'none'
        },
        '& .MuiMenuItem-root': {
            'div': {
                'p:nth-of-type(1)': {
                    padding: '0px',
                    fontSize: '16px',
                    fontWeight: '600',
                    color: theme.palette.athos.custom02,
                },
                'p:nth-of-type(2)': {
                    fontSize: '12px',
                    fontWeight: '400',
                    color: theme.palette.athos.custom02,
                },
            }
        },
        '& .MuiMenuItem-root:first-of-type': {
            width: '100%',
            padding: '8px 16px'
        },
        '& .MuiMenuItem-root:nth-of-type(2)': {
            padding: '16px'
        },
    }
});

export const IconButton = styled(CommonIconButton,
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
    }
));

export const IdeaContent = styled(Box)({
    '& p:nth-of-type(1)': {
        fontWeight: '500 !important',
        fontSize: '14px !important',
        lineHeight: '21px !important',
        color: `${theme.palette.athos.custom02} !important`,
    },
    '& p:nth-of-type(2)': {
        fontWeight: '400 !important',
        fontSize: '12px !important',
        lineHeight: '18px !important',
        color: `${theme.palette.athos.custom02} !important`,
    },
});
