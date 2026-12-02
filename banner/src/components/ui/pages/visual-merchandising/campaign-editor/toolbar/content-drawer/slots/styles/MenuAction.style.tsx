import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const MenuItemContent = styled(Box)({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    'svg': {
        height: '16px',
        width: '16px'
    },
    '.Mui-disabled &': {
        pointerEvents: 'auto',
        cursor: 'not-allowed'
    }
});

export const MenuItemText = styled('span')({
    fontSize: '14px',
    color: 'inherit'
});
