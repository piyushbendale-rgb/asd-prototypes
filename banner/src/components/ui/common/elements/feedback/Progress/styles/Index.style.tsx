import { styled, Box } from '@mui/material';

export const ProgressBox = styled(Box)({
    position: 'relative',
    display: 'inline-flex',
    '& > div': {
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
    }
});
