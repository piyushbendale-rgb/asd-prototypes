import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const ListBox = styled(Box)({
    maxHeight: 200, 
    overflowY: 'auto', 
    border: `1px solid ${theme.palette.greyColor.light2}`
});
