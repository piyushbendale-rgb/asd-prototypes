import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Container = styled(Box)({
    width: '100%',
    padding: '20px 24px',
    borderTop: '1px solid ' + theme.palette.athos.custom08,
    p: {
        fontSize: '12px'
    },
    button: {
        marginRight: '10px'
    }
});


export const ErrorHeader = styled(Typography,
    {
        shouldForwardProp: (prop) => prop !== 'paused'
    }
)<
    {
        paused: boolean
    }
>((
    {
        paused
    }
) => {
    return {
        '&& ': {
            fontSize: '14px',
            fontWeight: '500',
            lineHeight: '21px',
            color: theme.palette.primary.main,
        },
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        'svg': {
            width: '24px',
            height: '24px',
            color: paused ? theme.palette.orange.main : theme.palette.red.dark2
        }
    };
});

export const TabWithIcon = styled(Tab)({
    flexDirection: 'row',
    svg: {
        width: '16px',
        height: '16px',
        fill: theme.palette.deepOrange.dark4
    }
});
