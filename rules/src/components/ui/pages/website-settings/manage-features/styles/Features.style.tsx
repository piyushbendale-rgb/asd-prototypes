import { styled } from '@mui/material';
import theme from '@/components/theme';
import CommonLink from '@/components/ui/common/link/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import { LockOutlined as MuiLockOutlined } from '@mui/icons-material';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiDivider from '@/components/ui/common/elements/data-display/Divider';

export const Link = styled(CommonLink)({
    marginRight: 0,
    fontSize: '14px',
    display: 'inline',
    fontWeight: '400',
    color: theme.palette.athos.custom03,
    svg: {
        display: 'none'
    }
});

export const LockOutlined = styled(MuiLockOutlined)({
    width: '18px',
    marginRight: '15px',
    fill: theme.palette.athos.custom03
});

export const Divider = styled(MuiDivider)({
    marginRight: '10px',
    borderColor: theme.palette.athos.custom08
});

export const SectionItemTitle = styled(Typography)({
    fontWeight: 500,
    marginBottom: 0,
    fontSize: '20px',
    padding: '16px 0',
    color: theme.palette.primary.main
});

export const SectionItemContainer = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isNestedItem'
})<
    {
        isNestedItem: boolean;
    }
>((
    {
        isNestedItem
    }
) => (
    {
        gap: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: `8px 16px 16px ${isNestedItem ? '24px' : '8px'}`,
        span: {
            display: 'flex',
            a: {
                padding: '0 8px'
            }
        },
        '& > :first-of-type': {
            gap: '8px',
            display: 'flex',
            flexDirection: 'column',
            '& > :first-of-type': {
                gap: '8px',
                display: 'flex',
                alignItems: 'center',

            }
        },
        '& > :nth-of-type(2)': {
            display: 'flex',
            alignItems: 'center',
            '& label': {
                paddingRight: '24px'
            }
        }
    }
));

export const SubSectionItemTitle = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'enabled'
})<
    {
        enabled: boolean;
    }
>((
    {
        theme,
        enabled
    }
) => (
    {
        fontSize: '14px',
        fontWeight: '500',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        color: enabled ? theme.palette.primary.main : theme.palette.black.light
    }
));

export const SectionItemSubTitle = styled(Typography, {
    shouldForwardProp: (prop) => prop !== 'enabled'
})<
    {
        enabled: boolean;
    }
>((
    {
        theme,
        enabled
    }
) => (
    {
        color: enabled ? theme.palette.athos.custom02 : theme.palette.black.light
    }
));
