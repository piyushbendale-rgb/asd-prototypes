import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const StatsRow = styled(Box)({
    display: 'flex'
});

export const StatCell = styled(Box)({
    flex: 1,
    padding: '16px',
    borderRight: '1px solid #D2DEEB', // TODO: Color not available in palette
    '&:last-of-type': {
        borderRight: 'none'
    },
    '& > div:first-of-type': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '8px',
        '& > p': {
            fontSize: '12px',
            fontWeight: 400,
            lineHeight: '18px',
            color: theme.palette.athos.custom02
        },
        svg: {
            width: '20px',
            height: '20px',
            fill: theme.palette.athos.custom03
        }
    },
    '& > p:nth-of-type(1)': {
        fontSize: '20px',
        fontWeight: 500,
        lineHeight: '24px',
        marginBottom: '4px',
        color: theme.palette.primary.main
    },
    '& > p:nth-of-type(2)': {
        fontSize: '12px',
        fontWeight: 400,
        lineHeight: '18px',
        color: theme.palette.athos.custom02
    }
});
