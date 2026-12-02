import { styled } from '@mui/material/styles';
import Box from '@/components/ui/common/elements/layout/Box';

export const OverlayBackdrop = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'openDialog',
    }
)<
    {
        openDialog: boolean;
    }
>(
    (
        {
            openDialog
        }
    ) => (
        {
            position: 'fixed',
            inset: 0,
            zIndex: 1200,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.5)',
            pointerEvents: openDialog ? 'auto' : 'none',
        }
    )
);


export const OverlayContent = styled(Box)({
    position: 'relative',
    width: '100%',
    height: '100%',
    backgroundColor: '#fff',
});
