import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Wrapper = styled(Box)({
    '& > div:last-child': {
        paddingBottom: '30px'
    }
});

export const Section = styled(Box)({
    padding: '16px'
});

export const SectionTitle = styled(Typography)({
    fontWeight: 500,
    fontSize: '14px',
    lineHeight: '24px',
    color: theme.palette.primary.main,
});

export const SectionContent = styled(Box)({
    marginTop: '8px',
    padding: '8px 0px',
    borderRadius: '4px',
    background: theme.palette.greyColor.contrastText,
    border: `1px solid ${theme.palette.greyColor.light2}`,
});

export const SectionTextBody = styled(Box)({
    gap: '10px',
    display: 'flex',
    padding: '2px 8px',
    alignItems: 'center',
    alignSelf: 'stretch',
    justifyContent: 'space-between',
    svg: {
        margin: '0',
        color: theme.palette.primary.main
    },
    '& > div:nth-of-type(1)': {
        flexGrow: 1,
        width: '100%',
        fontWeight: 400,
        fontSize: '12px',
        maxWidth: '321px',
        lineHeight: '20px',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        color: theme.palette.greyColor.dark3,
    }
});

export const SectionSubHeaderBody = styled(SectionTextBody)({
    '& > div:nth-of-type(1)': {
        color: theme.palette.greyColor.dark
    }
});

export const BoostBadge = styled(Typography,
    {
        shouldForwardProp: (prop) => prop !== 'isBeaconBoostRule'
    }
)<
    {
        isBeaconBoostRule?: boolean
    }
>(
    (
        {
            isBeaconBoostRule = false
        }
    ) => (
        {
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
            background: isBeaconBoostRule
                ? theme.palette.purple.light
                : theme.palette.primary.main,
            color: theme.palette.primary.contrastText,
            border: `1px solid ${isBeaconBoostRule
                ? theme.palette.purple.light
                : theme.palette.primary.main
                }`,
        }
    )
);

export const SectionBodyContainer = styled(Box)({
    borderTop: `1px solid ${theme.palette.greyColor.light2}`,
    marginTop: '8px',
    '& > div:first-of-type': {
        paddingTop: '8px',
    },
});

export const SectionBody = styled(Box)({
    padding: '0 8px',
    '& p:first-of-type': {
        fontSize: '12px',
        fontWeight: 400,
        lineHeight: '20px',
        color: theme.palette.primary.main,
    },

    '& p:nth-of-type(2)': {
        fontSize: '12px',
        fontWeight: 400,
        lineHeight: '20px',
        color: theme.palette.athos.custom02,
    }
});
