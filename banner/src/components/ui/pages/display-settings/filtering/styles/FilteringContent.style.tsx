import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const FilterContentContainer = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isSmartSort'
})<
    {
        isSmartSort: boolean
    }
>((
    {
        isSmartSort
    }
) => (
    {
        gap: '8px',
        flexShrink: 0,
        display: 'flex',
        flexWrap: 'wrap',
        margin: '0px 24px',
        alignItems: 'center',
        width: 'calc(100% - 48px)',
        paddingTop: '8px',
        borderTop: `1px solid ${theme.palette.athos.custom08}`,
        justifyContent: isSmartSort ? 'space-between' : 'flex-end',
    }
));
