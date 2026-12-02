import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const SeedBrandSelectorContainer = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    fontSize: '14px',
    gap: '8px'
});

export const SmallBrandImageMediaContainer = styled(Box)({
    flexShrink: 0,
    maxWidth: '40px',
    borderRadius: '4px',
    img: {
        height: '30px'
    }
});
