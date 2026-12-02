import { styled } from '@mui/material';
import MuiBox from '@/components/ui/common/elements/layout/Box';

export const Box = styled(MuiBox)({
    '.ace_content, .ace_gutter-layer': {
        fontSize: '12px',
        background: '#F2F3FD' //TODO: Color not in pallatte
    },
    '.ace_editor': {
        fontSize: '12px',
        lineHeight: '14px',
        minHeight: '520px',
        maxHeight: '520px',
        width: '100% !important',
        height: '270px !important'
    }
});
