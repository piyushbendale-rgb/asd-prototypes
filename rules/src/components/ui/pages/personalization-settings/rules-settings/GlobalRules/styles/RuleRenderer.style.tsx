import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const FlexContainer = styled(Box)({
    gap: '12px',
    display: 'flex',
    alignItems: 'center'
});

export const RuleGroupContainer = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'index',
    }
)<
    {
        index: number,
    }
>((
    {
        index
    }
) => (
    {
        padding: '16px',
        borderRadius: '2px',
        borderLeft: `2px solid ${index % 2 === 0 ? theme.palette.lightBlue.main : theme.palette.blue.dark4}`,
        background: index % 2 === 0 ? theme.palette.athos.custom09 : theme.palette.athos.custom08,
        marginBlock: '16px'
    }
)
);
