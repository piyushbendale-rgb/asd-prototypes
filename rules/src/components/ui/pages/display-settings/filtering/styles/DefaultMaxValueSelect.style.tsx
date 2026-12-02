import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const ContainerBox = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    padding: '0px 12px 2px 0',
    '& > :first-of-type': {
        fontSize: '14px',
        fontWeight: 500,
        display: 'block',
        marginRight: '8px',
        color: theme.palette.athos.custom06
    },
    '& > .MuiBox-root': {
        gap: '8px',
        display: 'flex',
        alignItems: 'center'
    }
}));
