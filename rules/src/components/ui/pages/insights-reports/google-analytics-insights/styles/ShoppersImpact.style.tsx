import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const CardContainer = styled(Box)({
    width: '100%',
    padding: '16px',
    borderRadius: '8px',
    background: theme.palette.primary.contrastText,
    border: `1px solid ${theme.palette.greyColor.light2}`
});

export const Title = styled(Box)({
    gap: '8px',
    display: 'flex',
    fontSize: '16px',
    minHeight: '38px',
    fontWeight: '500',
    lineHeight: '150%',
    alignItems: 'center',
    justifyContent: 'flex-start',
    color: theme.palette.primary.main
});

export const RateContainer = styled(Box)({
    gap: '4px',
    width: '100%',
    padding: '8px',
    display: 'flex',
    minHeight: '108px',
    borderRadius: '4px',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: theme.palette.deepPurple.accent1,
    '& > p': {
        textTransform: 'capitalize',
        '& strong': {
            width: '100%',
            display: 'block',
            fontSize: '24px',
            fontWeight: '500',
            lineHeight: '32px',
            color: theme.palette.primary.main,
        },
        width: '33%',
        height: '94px',
        display: 'flex',
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '150%',
        textAlign: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        justifyContent: 'center',
        color: theme.palette.primary.main,
    },
    '& > p:nth-of-type(1)': {
        paddingRight: '8px',
        borderRight: '1px solid #D2DEEB' //TODO: not in palette
    }
});


export const SearchImpact = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'highLowStatus'
    }
)<
    {
        highLowStatus?: string,

    }
>(
    (
        {
            highLowStatus
        }
    ) => (
        {
            width: '33%',
            display: 'flex',
            height: '108px',
            minHeight: '108px',
            borderRadius: '4px',
            position: 'relative',
            alignItems: 'center',
            flexDirection: 'column',
            justifyContent: 'center',
            background:
                highLowStatus === 'more'
                    ? '#CCFF90' //TODO: not in palette
                    : highLowStatus === 'less'
                        ? '#FEEBEE' //TODO: not in palette
                        : '#E2ECF8', //TODO: not in palette
            'svg': {
                top: '10px',
                right: '10px',
                position: 'absolute',
                fill: highLowStatus === 'more'
                    ? '#33691E'
                    : highLowStatus === 'less'
                        ? '#C62828'
                        : '#5A6A73',
            },
            '& > p:nth-of-type(1)': {
                fontSize: '24px',
                fontWeight: '500',
                lineHeight: '32px',
                textAlign: ' center',
                color: highLowStatus === 'more'
                    ? '#33691E'
                    : highLowStatus === 'less'
                        ? '#C62828'
                        : '#5A6A73',
            },
            '& > p:nth-of-type(2)': {
                fontSize: '12px',
                fontWeight: '400',
                lineHeight: '150%',
                textTransform: 'capitalize',
                color: highLowStatus === 'more'
                    ? '#33691E'
                    : highLowStatus === 'less'
                        ? '#C62828'
                        : '#5A6A73',
            },
        }
    )
);
