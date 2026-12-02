import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const ContentBox = styled(Box)({
    gap: '4px',
    display: 'flex',
    margin: '4px 0px',
    justifyContent: 'space-between'
});

export const SortText = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isBold'
})<
    {
        isBold?: boolean
    }
>((
    {
        theme,
        isBold = false
    }
) => ({
    width: '100%',
    display: 'flex',
    fontSize: '12px',
    maxHeight: '20px',
    lineHeight: '20px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    color: theme.palette.athos.custom02,
    '& > div:nth-of-type(1)': {
        fontWeight: 400,
        minWidth: '24px',
        maxWidth: '100px',
    },
    '& > div:nth-of-type(2) > span': {
        fontWeight: isBold ? 700 : 400,
    },
}));

export const BoostBadge = styled(Typography, {
    shouldForwardProp: (prop) => prop !== 'isBold' && prop !== 'isBeaconBoostRule'
})<
    {
        isBold?: boolean
        isBeaconBoostRule?: boolean
    }
>((
    {
        theme,
        isBold = false,
        isBeaconBoostRule = false
    }
) => ({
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
            ? theme.palette.purple.light
            : theme.palette.primary.main
        ),
    background: isBold
        ? (isBeaconBoostRule
            ? theme.palette.purple.light
            : theme.palette.primary.main
        )
        : theme.palette.deepPurple.accent1,
    border: `1px solid ${isBold
        ? (isBeaconBoostRule
            ? theme.palette.purple.light
            : theme.palette.primary.main
        )
        : theme.palette.deepPurple.accent1
        }`,
}));

export const ShowMore = styled(Typography)({
    fontSize: '12px',
    cursor: 'pointer',
    fontWeight: '400',
    lineHeight: '22px',
    textDecorationLine: 'underline',
    color: theme.palette.accent1.main
});
