import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

// The knowledge base link at the button's size (the console Link inherits the 16px body text; buttons are 14px).
export const KnowledgeBaseLink = styled(Box)({
    fontSize: '14px',
    fontWeight: 500,
    lineHeight: '20px',
    '& svg': {
        width: '16px',
        height: '16px',
    },
});
