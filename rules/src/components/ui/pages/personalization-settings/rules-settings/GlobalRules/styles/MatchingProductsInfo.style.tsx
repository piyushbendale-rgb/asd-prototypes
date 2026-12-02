import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const TypoContainer = styled(Box)<
    {
        percentvalue: number;
    }
>(
    (
        {
            percentvalue
        }
    ) => (
        {
            gap: '8px',
            display: 'flex',
            padding: '8px 0',
            alignItems: 'center',
            justifyContent: 'flex-end',
            p: {
                fontSize: '12px',
                fontWeight: '400',
                padding: '4px 8px',
                lineHeight: '16px',
                borderRadius: '4px',
                color: theme.palette.athos.main,
                background: percentvalue >= 100 ? theme.palette.error.main : percentvalue >= 50 && percentvalue < 100 ? theme.palette.orange.main : theme.palette.dev.custom11
            }
        }
    )
);

export const Loader = styled(Box)({
    gap: '8px',
    display: 'flex',
    padding: '8px 0',
    alignItems: 'center',
    justifyContent: 'flex-end',
    p: {
        fontSize: '12px',
        fontWeight: '400',
        padding: '4px 8px',
        lineHeight: '16px',
        borderRadius: '4px',
        color: theme.palette.athos.main,
        background: theme.palette.dev.custom11
    }
});
