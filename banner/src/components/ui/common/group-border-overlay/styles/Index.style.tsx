import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const TooltipWrapper = styled(Box)({
    position: 'absolute',
    pointerEvents: 'none',
    zIndex: 10,
});
