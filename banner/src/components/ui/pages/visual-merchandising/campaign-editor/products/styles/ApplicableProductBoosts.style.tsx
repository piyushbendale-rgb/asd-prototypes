import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { styled, TableRow as MuiTableRow } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const BoostWrapper = styled(Box)({
    padding: '8px',
    borderTop: `1px solid ${theme.palette.athos.custom08}`,
    table: {
        td: {
            background: `${theme.palette.primary.contrastText} !important`
        }
    }
});

export const TableRow = styled(MuiTableRow)({
    td: {
        padding: '3px 5px'
    }
});

export const BoostTitle = styled(Typography)({
    display: 'flex',
    fontSize: '12px',
    fontWeight: '500',
    lineHeight: '22px',
    alignItems: 'center',
    justifyContent: 'flex-start',
    color: theme.palette.primary.main,
    svg: {
        cursor: 'pointer',
        fill: theme.palette.primary.main
    }
});

export const BoostField = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'isBold'
    }
)<
    {
        isBold?: boolean
    }
>(
    (
        {
            theme,
            isBold = false
        }
    ) => (
        {
            width: '80px',
            fontSize: '12px',
            lineHeight: '22px',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            fontWeight: isBold ? 600 : 400,
            color: theme.palette.athos.custom02
        }
    )
);

export const BoostValue = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'isBold'
    }
)<
    {
        isBold?: boolean
    }
>(
    (
        {
            theme,
            isBold = false
        }
    ) => (
        {
            width: '80px',
            fontSize: '12px',
            lineHeight: '22px',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            fontWeight: isBold ? 600 : 400,
            color: theme.palette.athos.custom02
        }
    )
);

export const BoostBadge = styled(Typography,
    {
        shouldForwardProp: (prop) => prop !== 'isBold' && prop !== 'isBeaconBoostRule'
    }
)<
    {
        isBold?: boolean,
        isBeaconBoostRule?: boolean
    }
>(
    (
        {
            theme,
            isBold = false,
            isBeaconBoostRule = false
        }
    ) => (
        {
            width: '20px',
            fontWeight: 700,
            display: 'flex',
            minWidth: '20px',
            fontSize: '10px',
            maxHeight: '20px',
            lineHeight: '20px',
            textAlign: 'center',
            borderRadius: '50%',
            alignItems: 'center',
            justifyContent: 'center',
            color: isBold
                ? theme.palette.primary.contrastText
                : (isBeaconBoostRule
                    ? theme.palette.purple.dark
                    : theme.palette.primary.main
                ),
            background: isBold
                ? (isBeaconBoostRule
                    ? theme.palette.purple.dark
                    : theme.palette.primary.main
                )
                : theme.palette.deepPurple.accent1,
            border: `1px solid ${isBold
                ? (isBeaconBoostRule
                    ? theme.palette.purple.dark
                    : theme.palette.primary.main
                )
                : theme.palette.deepPurple.accent1
                }`,
        }
    )
);

export const ShowMore = styled(Typography)({
    fontSize: '12px',
    cursor: 'pointer',
    fontWeight: '400',
    lineHeight: '22px',
    textDecorationLine: 'underline',
    color: theme.palette.athos.custom03
});
