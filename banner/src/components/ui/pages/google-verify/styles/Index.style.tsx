import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '100%',
    display: 'block',
    minHeight: '100vh',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    '@media(max-height: 700px)': {
        alignItems: 'center',
    }
});

export const Wrapper = styled(Box)({
    top: '50%',
    left: '50%',
    width: '400px',
    padding: '20px',
    display: 'flex',
    minHeight: '400px',
    position: 'absolute',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    transform: 'translate(-50%, -50%)',
});
