import theme from '@/components/theme';
import { styled } from '@mui/material';
import MuiBox from '@/components/ui/common/elements/layout/Box';

export const ContentBox = styled(MuiBox)({
    textAlign: 'center',
    '& > :first-of-type': {
        fontSize: '16px',
        fontWeight: '600',
        padding: '16px 0',
        lineHeight: '28px',
        color: theme.palette.primary.main
    },
    '& > :nth-of-type(2)': {
        width: '435px',
        display: 'flex',
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        textAlign: 'center',
        justifyContent: 'center',
        color: theme.palette.athos.custom02,
        span: {
            display: 'flex',
            fontSize: '14px',
            fontWeight: '500',
            lineHeight: '22px',
            margin: '0 0 0 3px',
            textAlign: 'center',
            color: theme.palette.athos.custom03,
            a: {
                color: 'inherit',
                textDecorationLine: 'underline',
            }
        }
    }
});

export const Container = styled(MuiBox)({
    width: '100%',
    display: 'flex',
    height: '603px',
    flexShrink: '0',
    padding: '10px 0',
    flexDirection: 'column',
    alignItems: 'flex-start',
    '@media (max-height: 900px)': {
        height: '500px',
    },
    '@media (max-height: 800px)': {
        height: '400px',
    }
});

export const Box = styled(MuiBox)({
    gap: '16px',
    flex: '1 0 0',
    display: 'flex',
    textAlign: 'center',
    borderRadius: '4px',
    alignItems: 'center',
    alignSelf: 'stretch',
    flexDirection: 'column',
    justifyContent: 'center',
    background: theme.palette.athos.custom08,
    svg: {
        path: {
            fill: theme.palette.primary.main
        }
    }
});
