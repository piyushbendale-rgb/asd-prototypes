import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    gap: '20px',
    width: '924px',
    display: 'flex',
    padding: '2px 24px',
    '& > div': {
        width: '924px',
        display: 'block',
        '& label': {
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            lineHeight: '22px',
            marginBottom: '8px',
            color: theme.palette.primary.main
        }
    }
});
