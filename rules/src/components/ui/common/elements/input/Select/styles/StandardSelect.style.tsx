import { styled, Box } from '@mui/material';

export const Loader = styled(Box)({
    display: 'flex',
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    span: {
        width: '15px !important',
        height: '15px !important',
        color: '#008DD4' //TODO: Color not in palette
    }
});
