import theme from '@/components/theme';
import { styled } from '@mui/material/styles';
import NextLink from '@/components/ui/common/link/Index';;
import CommonList from '@/components/ui/common/elements/data-display/List/Index';
import { ListItemButton as MuiListItemButton, Divider as MuiDivider } from '@mui/material';

export const List = styled(CommonList)({
    width: '100%',
    overflow: 'auto',
    paddingBottom: 0,
    maxHeight: '241px',
});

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
            minHeight: '48px',
            color: theme.palette.primary.main,
            ...(isActive && {
                backgroundColor: theme.palette.athos.custom04,
                color: theme.palette.primary.main,
            }),

            '& > div:nth-of-type(1)': {
                color: theme.palette.blueGrey.light3,
                marginRight: '12px',
                minWidth: 'auto',
                ...(isActive && {
                    color: theme.palette.primary.main,
                })
            },
            '& > div:nth-of-type(2)': {
                color: theme.palette.greyColor.dark,
                margin: 0,
                '& span': {
                    fontWeight: 400,
                    fontSize: '14px',
                    lineHeight: '18px'
                },
                ...(isActive && {
                    color: theme.palette.athos.custom02,
                }),
            },
            '& svg': {
                width: '18px',
                height: '18px',
                fontWeight: 500,
                fill: theme.palette.athos.custom02
            }
        }
    )
);

export const Link = styled(NextLink,
    {
        shouldForwardProp: (prop) => prop !== 'isActive'
    }
)<
    {
        isActive?: boolean
    }
>(
    (
        {
            isActive
        }
    ) => (
        {
            textDecoration: 'none',
            pointerEvents: isActive ? 'none' : 'initial',
        }
    )
);

export const Divider = styled(MuiDivider)({
    width: '100%',
    margin: '0 auto',
    borderColor: theme.palette.athos.custom08,
});
