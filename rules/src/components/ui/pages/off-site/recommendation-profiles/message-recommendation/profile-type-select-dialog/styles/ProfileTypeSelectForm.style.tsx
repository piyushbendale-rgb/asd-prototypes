import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const BodyWrapper = styled(Box)({
    height: '100%',
    display: 'flex',
    flexDirection: 'column'
});

export const StyledBody = styled(Box)({
    '[data-dialog="body"]': {
        height: 'auto',
        maxHeight: 'none',
        minHeight: '537px',
        paddingInline: '24px'
    },
});
