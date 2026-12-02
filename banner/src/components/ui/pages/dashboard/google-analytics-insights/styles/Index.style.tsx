import theme from '@/components/theme';
import { alpha, styled } from '@mui/material/styles';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    borderRadius: 12,
    margin: '20px auto',
    maxWidth: '1980px',
    background: theme.palette.primary.contrastText
});

export const SiteSearchContainer = styled(Box)({
    width: '100%',
    borderRadius: '8px',
    background: theme.palette.primary.contrastText,
    '& > div:nth-of-type(2)': {
        gap: '40px',
        display: 'flex',
        padding: '16px',
        alignItems: 'center',
        justifyContent: 'space-between',
        '& > div': {
            width: '50%',
        }
    }
});

export const Header = styled(Box)({
    display: 'flex',
    padding: '16px',
    gap: '15px',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '& > p': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '150%',
        color: theme.palette.primary.main
    },
    '& > div:nth-of-type(1)': {
        gap: '15px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        '& > a': {
            width: '30px',
            height: '30px',
            display: 'flex',
            borderRadius: '8px',
            alignItems: 'center',
            justifyContent: 'center',
            background: alpha(theme.palette.info.main, 0.12),
            '&:hover': {
                background: alpha(theme.palette.info.main, 0.30),
            },
            svg: {
                width: '15px',
                height: '15px',
                fill: theme.palette.athos.main
            }
        }
    }
});

export const Main = styled(Box)({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
    justifyContent: 'space-between'
});

export const AverageContainer = styled(Box)({
    width: '50%',
    borderRight: `1px solid ${theme.palette.athos.custom08}`,
});

export const RevenueContainer = styled(Box)({
    width: '50%',
    borderRight: `1px solid ${theme.palette.athos.custom08}`,
});

export const ValueBox = styled(Box)({
    width: '100%',
    display: 'flex',
    minHeight: '86px',
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'center',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '& > p:nth-of-type(1)': {
        gap: '4px',
        display: 'flex',
        fontSize: '24px',
        fontWeight: '500',
        lineHeight: '32px',
        alignItems: 'baseline',
        color: theme.palette.primary.main,
        span: {
            height: '24px',
            display: 'flex',
            fontSize: '12px',
            minWidth: '47px',
            fontWeight: '500',
            padding: '4px 7px',
            lineHeight: '150%',
            borderRadius: '16px',
            alignItems: 'center',
            background: theme.palette.orange.dark3,
            color: theme.palette.primary.contrastText,
            svg: {
                width: '15px',
                height: '16px'
            }
        }
    },
    '& > p:nth-of-type(2)': {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '32px',
        color: theme.palette.athos.custom02
    }
});

export const GraphContainer = styled(Box)({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    '& > div': {
        padding: '16px',
        width: '100%',
    }
});

export const Title = styled(Box)({
    fontSize: '12px',
    fontWeight: '400',
    lineHeight: '150%',
    color: theme.palette.primary.main
});

export const List = styled(Box)({
    '& > div:nth-of-type(1)': {
        borderBottom: `1px solid ${theme.palette.athos.custom08}`
    },
});

export const Wrapper = styled(Box)({
    width: 160,
    height: 224,
    position: 'relative',
    margin: '0 auto 8px'
});

export const CenterPercentage = styled(Box)({
    top: '50%',
    left: '50%',
    position: 'absolute',
    transform: 'translate(-50%, -50%)'
});

export const ListItem = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '5px 0',
    '& > p:nth-of-type(1)': {
        fontSize: '11px',
        fontWeight: '400',
        lineHeight: '120%',
        color: theme.palette.athos.custom02,
        span: {
            width: '10px',
            height: '10px',
            marginRight: '6px',
            borderRadius: '100px',
            display: 'inline-block',
            background: theme.palette.lightBlue.main
        }
    },
    '& > p:nth-of-type(2)': {
        fontSize: '11px',
        fontWeight: '400',
        lineHeight: '120%',
        color: theme.palette.athos.custom02
    }
});

export const BarChartWrapper = styled(Box)({
    height: 224,
    width: '100%',
    marginBottom: 12,
    '& > div:nth-of-type(1)': {
        margin: 'auto',
    }
});
