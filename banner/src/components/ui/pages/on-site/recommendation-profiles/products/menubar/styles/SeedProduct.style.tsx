import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const SeedProductContainer = styled(Box)({
    '&& .MuiPaper-root': {
        height: '100%',
        border: 'none',
        padding: '16px',
        cursor: 'pointer',
        borderRadius: '0px',
        backgroundColor: 'rgba(33, 150, 243, 0.08)', //TODO: Color not available in palette
    }
    ,
    // Keep MiniProductCard shared styles unchanged and align image only for seed-product row.
    '&& .MuiPaper-root img': {
        marginTop: '-9px'
    }
});
