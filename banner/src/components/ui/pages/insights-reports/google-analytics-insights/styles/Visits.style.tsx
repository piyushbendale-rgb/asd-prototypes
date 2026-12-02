import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const CardContainer = styled(Box)({
    width: '100%',
    padding: '16px',
    borderRadius: '8px',
    background: theme.palette.primary.contrastText,
});

export const Title = styled(Box)({
    gap: '8px',
    display: 'flex',
    fontSize: '16px',
    fontWeight: '500',
    lineHeight: '150%',
    alignItems: 'center',
    justifyContent: 'flex-start',
    color: theme.palette.primary.main,
    svg: {
        width: '24px',
        height: '24px',
        fill: theme.palette.deepPurple.light
    }
});

export const CircleContainer = styled(Box)({
    width: 160,
    height: 160,
    margin: '0 auto 8px'
});

export const ChartBlock = styled(Box)({
    margin: '8px 0',
    padding: '16px 0 8px 0',
    borderBottom: '1px solid #D2DEEB'
});

export const SearchData = styled(Box)({
    padding: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    background: theme.palette.dev.custom05,
    '& div': {
        width: '50%',
        '& p:nth-of-type(1)': {
            fontSize: '16px',
            fontWeight: '600',
            lineHeight: '150%',
            color: theme.palette.athos.custom03
        },
        '& p:nth-of-type(2)': {
            fontSize: '12px',
            fontWeight: '400',
            lineHeight: '150%',
            color: theme.palette.athos.custom02
        }
    },
    '& div:nth-of-type(2)': {
        borderLeft: '1px solid #D2DEEB',
        paddingLeft: '16px',
        marginLeft: '16px',
        '& p:nth-of-type(1)': {
            color: theme.palette.primary.main
        }
    }
});

export const ChartData = styled(Box)({
    gap: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    '& div:nth-of-type(2)': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '150%',
        color: theme.palette.athos.custom02,
        '& strong': {
            width: '100%',
            display: 'block',
            fontSize: '48px',
            fontWeight: '600',
            lineHeight: '50px',
            marginBottom: '8px',
            color: theme.palette.primary.main
        }
    }
});

export const RateContainer = styled(Box)({
    '& > p:nth-of-type(1)': {
        fontSize: '16px',
        margin: '12px 0',
        fontWeight: '500',
        lineHeight: '150%',
        color: theme.palette.primary.main
    }
});

export const RateData = styled(Box)({
    gap: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    '& > div:nth-of-type(1)': {
        width: '50%',
        padding: '8px',
        minHeight: '108px',
        borderRadius: '4px',
        background: theme.palette.dev.custom05,
        '& p:nth-of-type(1)': {
            fontSize: '16px',
            fontWeight: '600',
            lineHeight: '150%',
            color: theme.palette.athos.custom03
        },
        '& p:nth-of-type(2)': {
            fontSize: '12px',
            fontWeight: '400',
            lineHeight: '150%',
            color: theme.palette.athos.custom02
        },
        '& div:nth-of-type(2)': {
            marginTop: '8px',
            '& p:nth-of-type(1)': {
                color: theme.palette.primary.main
            }
        }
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
            width: '50%',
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
                    ? '#CCFF90'
                    : highLowStatus === 'less'
                        ? '#FEEBEE'
                        : '#E2ECF8',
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
            '& p:nth-of-type(1)': {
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
            '& p:nth-of-type(2)': {
                fontSize: '12px',
                fontWeight: '400',
                lineHeight: '150%',
                color: highLowStatus === 'more'
                    ? '#33691E'
                    : highLowStatus === 'less'
                        ? '#C62828'
                        : '#5A6A73',
            },
        }
    )
);
