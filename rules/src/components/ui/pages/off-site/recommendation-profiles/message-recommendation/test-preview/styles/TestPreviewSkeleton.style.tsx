import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    padding: '24px',
    height: '482px',
    '& div:nth-of-type(1)': {
        gap: '10px',
        display: 'flex',
        marginBottom: '20px'
    },
    '& div:nth-of-type(2)': {
        padding: '20px',
        overflow: 'hidden',
        background: '#F7F9FB',
        height: 'calc(100% - 40px)',
        '& div:nth-of-type(1)': {
            gap: '10px',
            display: 'flex',
            marginBottom: '10px',
            justifyContent: 'flex-end'
        },
    }
});
