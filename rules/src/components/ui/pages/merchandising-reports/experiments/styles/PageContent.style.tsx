import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '100%',
    iframe:{
        marginBottom: '-10px'
    }
});

export const SwitchBox = styled(Box)({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    padding: '12px 24px',
    backgroundColor: '#FFF4E5',     //TODO: Color not in the palette
    justifyContent: 'space-between',
    marginBottom: '20px'
});

export const InfoText = styled(Box)({
    gap: '8px',
    display: 'flex',
    fontSize: '14px',
    alignItems: 'center',
});
