import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { styled, TooltipProps, Typography } from '@mui/material';
import MuiGrid from '@/components/ui/common/elements/layout/Grid';
import CommonTooltip from '@/components/ui/common/elements/data-display/Tooltip';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';

export const ContentCount = styled(Box)({
    minWidth: '29px',
    maxWidth: '100%',
    height: '20px',
    display: 'flex',
    padding: '0 12px',
    borderRadius: '4px',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.palette.black.light5
});

export const TitleLink = styled(Typography)({
    width: '100%',
    height: '100%',
    display: 'flex',
    padding: '2px 17px',
    alignItems: 'center',
    fontSize: '14px',
    textDecoration: 'none',
    color: theme.palette.athos.custom02,
    '&:hover': {
        textDecoration: 'underline',
        cursor: 'pointer',
        color: theme.palette.athos.custom03,
    }
});

export const ConfigListBox = styled(Box)({
    gap: 2,
    display: 'flex',
    textAlign: 'center'
});

export const ConfigurationButton = styled(IconButton,
    {
        shouldForwardProp: (prop) => prop !== 'active'
    }
)<
    {
        active: boolean
    }
>(
    (
        {
            theme,
            active
        }
    ) => (
        {
            cursor: 'default',
            'svg': {
                width: '16px',
                height: '16px',
                color: active ? theme.palette.athos.custom03 : theme.palette.deepPurple.light,
                path: {
                    fill: active ? theme.palette.athos.custom03 : theme.palette.deepPurple.light,
                    stroke: active ? theme.palette.athos.custom03 : theme.palette.deepPurple.light
                }
            }
        }
    )
);

export const CampaignActive = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'isExpired' && prop !== 'isOverridden'
    }
)<
    {
        isExpired: boolean,
        isOverridden: boolean
    }
>(
    (
        {
            theme,
            isExpired,
            isOverridden
        }
    ) => (
        {
            color: isExpired ? theme.palette.dev.custom03 :
                isOverridden ? theme.palette.greyColor.dark : 'inherit'
        }
    )
);

export const Grid = styled(MuiGrid)({
    margin: '0',
    width: '100%',
    '& > div': {
        width: '100%',
        padding: '0 12px',
        '.MuiTableContainer-root': {
            maxHeight: 'calc(100vh - 426px)',
            '@media(max-width: 970px)': {
                maxHeight: 'calc(100vh - 444px)'
            },
        },
        'table > tbody > tr > td:nth-of-type(2)': {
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
) => (<CommonTooltip {...props} classes={{ popper: className }} />)
)(
    {
        '& .MuiTooltip-tooltip': {
            textAlign: 'center'
        },
    }
);

export const ExperimentsBox = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'isInExperimentPeriod'
    }
)<
    {
        isInExperimentPeriod: boolean
    }
>(
    (
        {
            isInExperimentPeriod
        }
    ) => (
        {
            gap: '6px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            p: {
                fontSize: '12px',
                fontWeight: '400',
                color: theme.palette.athos.custom02,
            },
            button: {
                height: '20px',
                fontSize: '12px',
                padding: '0px 8px',
                border: '1px solid ' + theme.palette.athos.custom03,
                color: isInExperimentPeriod ? theme.palette.primary.contrastText : theme.palette.athos.custom03,
                backgroundColor: isInExperimentPeriod ? theme.palette.athos.custom03 : theme.palette.primary.contrastText,
                '&:hover': {
                    color: theme.palette.primary.contrastText,
                    backgroundColor: isInExperimentPeriod ? theme.palette.primary.dark : theme.palette.athos.custom03,
                }
            }
        }
    )
);
