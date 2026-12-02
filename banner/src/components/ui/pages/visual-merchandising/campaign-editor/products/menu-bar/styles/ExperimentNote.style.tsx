import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Note = styled(Box)(
    {
        gap: '6px',
        width: '100%',
        padding: '10px 16px',
        height: 'max-content',
        background: '#FFF4E5',
        display: 'inline-flex',
        justifyContent: 'start',
        alignItems: 'flex-start',
        span: {
            fontSize: '14px',
            fontWeight: '500',
            lineHeight: '22px',
            color: theme.palette.primary.main,
            display: 'inline'
        },
        p: {
            fontSize: '14px',
            fontWeight: '500',
            lineHeight: '22px',
            color: theme.palette.primary.main,
        },
        svg: {
            width: '20px',
            fill: theme.palette.primary.main,
        },
        a: {
            display: 'inline-block',
            textDecoration: 'underline'
        }
    }
);
