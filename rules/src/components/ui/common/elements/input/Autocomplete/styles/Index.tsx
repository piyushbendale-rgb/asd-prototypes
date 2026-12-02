import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Loader = styled(Box)({
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
    top: '34px',
    position: 'absolute',
    span: {
        width: '15px !important',
        height: '15px !important',
        color: '#008DD4' //TODO: Color not in palette
    }
});
