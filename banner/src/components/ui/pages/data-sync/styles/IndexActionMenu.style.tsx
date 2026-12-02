import { styled } from '@mui/material';
import theme from '@/components/theme';
import Menu from '@/components/ui/common/elements/navigation/Menu/Index';

export const ActionMenu = styled(Menu)({
    '&& .MuiPaper-root': {
        border: '1px solid ' + theme.palette.athos.custom07,
    },
    '&& .MuiMenuItem-root': {
        padding: '16px',
        p: {
            display: 'flex',
            justifyContent: 'space-between',
            width: '100%',
            fontSize: '14px',
            'svg': {
                color: theme.palette.deepOrange.dark4,
                height: '18px',
                width: '18px'
            }
        },
    },
});
