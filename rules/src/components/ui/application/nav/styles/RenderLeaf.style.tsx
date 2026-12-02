import theme from '@/components/theme';
import { styled } from '@mui/material/styles';
import NextLink from '@/components/ui/common/link/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiListItemButton from '@/components/ui/common/elements/data-display/List/ListItemButton';

export const ListItemButton = styled(MuiListItemButton,
    {
        shouldForwardProp: (prop) => prop !== 'isActive',
    }
)<
    {
        isActive: boolean
    }
>(
    (
        {
            isActive
        }
    ) => (
        {
            padding: '7px 16px',
            color: theme.palette.primary.main,
            ...(isActive && {
                color: theme.palette.primary.main,
                backgroundColor: 'rgba(0, 0, 0, 0.04)' //This color is not defined in the theme palette need to check with victor
            }),
            '&:hover': {
                backgroundColor: 'transparent'
            },
            '& > div:nth-of-type(1)': {
                minWidth: 'auto',
                marginRight: '12px',
                color: theme.palette.athos.custom01,
                ...(isActive && {
                    color: theme.palette.greyColor.dark2,
                }),
                '& > svg': {
                    width: '16px',
                    height: '16px',
                    '&:hover': {
                        opacity: 1
                    }
                }
            },
            '& > div:nth-of-type(2)': {
                margin: 0,
                color: theme.palette.primary.main,
                '& > span': {
                    fontWeight: 400,
                    fontSize: '14px',
                    lineHeight: '20px'
                },
                ...(isActive && {
                    color: theme.palette.primary.main
                }),
            },
        }
    )
);

export const Link = styled(NextLink,
    {
        shouldForwardProp: (prop) => prop !== 'isActive' && prop !== 'isMenuDisabled'
    }
)<
    {
        isActive?: boolean;
        isMenuDisabled?: boolean
    }
>(
    (
        {
            isActive,
            isMenuDisabled,
        }
    ) => (
        {
            textDecoration: 'none',
            opacity: isMenuDisabled ? '0.5' : '1',
            pointerEvents: isActive || isMenuDisabled ? 'none' : 'initial',
            '& > div': {
                display: 'flex',
                flexDirection: 'column',
            },
            '&:hover': {
                '& > div': {
                    backgroundColor: 'rgba(0, 0, 0, 0.04)' //This color is not defined in the theme palette need to check with victor
                }
            },
            'svg[data-testid="OpenInNewOutlinedIcon"]': {
                top: '10px',
                right: '20px',
                position: 'absolute',
                fill: theme.palette.greyColor.dark2,
            },
        }
    )
);

export const ListDescription = styled(Box)({
    width: '200px',
    fontWeight: 400,
    fontSize: '12px',
    overflow: 'hidden',
    lineBreak: 'strict',
    lineHeight: 'normal',
    whiteSpace: 'normal',
    padding: '0 2px 10px 50px',
    overflowWrap: 'break-word',
    color: theme.palette.athos.custom02,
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
