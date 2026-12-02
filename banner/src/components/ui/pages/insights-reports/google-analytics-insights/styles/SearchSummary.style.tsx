import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const Title = styled(Box)({
    fontSize: '20px',
    fontWeight: '500',
    lineHeight: '120%',
    color: theme.palette.primary.main,
    'span': {
        width: '100%',
        display: 'block',
        color: theme.palette.athos.custom03
    }
});

export const List = styled(Box)({
    'ul': {
        margin: '16px 0 0 0',
        padding: '0 0 0 25px',
        'li': {
            fontSize: '12px',
            fontWeight: '400',
            lineHeight: '150%',
            color: theme.palette.athos.custom02,
            'span': {
                color: theme.palette.athos.custom03
            }
        }
    }
});
