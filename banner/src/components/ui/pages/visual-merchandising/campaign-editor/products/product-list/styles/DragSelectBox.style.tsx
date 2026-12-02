import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const ColorBox = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'dragBox' && prop !== 'slotColor',
    }
)<
    {
        dragBox: { x: number; y: number; w: number; h: number },
        slotColor?: string
    }
>((
    {
        dragBox,
        slotColor = '#ddd'
    }
) => (
    {
        zIndex: 10,
        borderRadius: 6,
        position: 'absolute',
        pointerEvents: 'none',
        left: dragBox.x, top: dragBox.y,
        width: dragBox.w, height: dragBox.h,
        background: 'rgba(59,130,246,0.08)',
        border: `2px dashed ${alpha(slotColor, 0.8)}`
    }));
