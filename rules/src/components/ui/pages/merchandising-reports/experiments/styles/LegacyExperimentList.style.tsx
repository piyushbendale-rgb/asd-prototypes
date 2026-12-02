import theme from '@/components/theme';
import { styled, TooltipProps } from '@mui/material';
import Link from '@/components/ui/common/link/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiGrid from '@/components/ui/common/elements/layout/Grid';
import CommonTooltip from '@/components/ui/common/elements/data-display/Tooltip';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';

export const ContentCount = styled(Box)({
    width: 'auto',
    height: '20px',
    display: 'flex',
    minWidth: '36px',
    padding: '0 12px',
    borderRadius: '4px',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.12)',
});

export const ConfigurationButton = styled(IconButton, {
    shouldForwardProp: (prop) => prop !== 'active'
})<{ active: boolean }>(({ theme, active }) => ({
    cursor: 'default',
    'svg': {
        width: '16px',
        height: '16px',
        color: active ? theme.palette.accent2.main : theme.palette.greyColor.light,
        path: {
            fill: active ? theme.palette.accent2.main : theme.palette.greyColor.light,
        }
    }
}));

export const Grid = styled(MuiGrid)({
    margin: '0 24px',
    borderRadius: '8px',
    width: 'calc(100% - 48px)',
    background: theme.palette.primary.contrastText,
    '& > p:nth-of-type(1)': {
        width: '100%',
        fontSize: '16px',
        fontWeight: '500',
        padding: '14px 0 10px',
        color: theme.palette.primary.main,
    },
    '& > div': {
        '.MuiTableContainer-root': {
            maxHeight: 'calc(100vh - 390px)'
        },
        'table > tbody > tr > td:nth-of-type(1)': {
            padding: 0
        }
    }
});

export const ContextContent = styled(Box)({
    textAlign: 'center'
});

export const Tooltip = styled((
    {
        className,
        ...props
    }:
        TooltipProps
) => (
    <CommonTooltip {...props} classes={{ popper: className }} />
))({
    '& .MuiTooltip-tooltip': {
        textAlign: 'center'
    },
});

export const CampaignContainer = styled(Box)({
    display: 'flex',
    width: '100%',
    '& > :first-of-type': {
        flexGrow: 1
    },
    '& > :nth-of-type(2)': {
        opacity: 0,
        width: '20px',
        alignContent: 'center',
        transition: 'opacity 0.3s ease-in-out',
        svg: {
            fill: theme.palette.primary.main
        }
    },
    '&:hover > :nth-of-type(2)': {
        opacity: 1,
    }
});

export const TitleLink = styled(Link)({
    width: '100%',
    height: '100%',
    display: 'flex',
    padding: '2px 17px',
    alignItems: 'center',
    textDecoration: 'none',
    color: theme.palette.athos.custom02,
    '&:hover': {
        textDecoration: 'underline',
        color: theme.palette.athos.custom03
    }
});
