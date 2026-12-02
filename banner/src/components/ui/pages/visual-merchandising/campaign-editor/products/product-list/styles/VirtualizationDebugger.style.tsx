import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const DebuggerPanel = styled(Box)({
    position: 'fixed',
    bottom: 12,
    right: 12,
    zIndex: 9999,
    minWidth: 220,
    padding: '10px 12px',
    borderRadius: 8,
    background: 'rgba(28,28,30,0.95)',
    color: '#fff',
    fontSize: 12,
    boxShadow: '0 6px 20px rgba(0,0,0,.25)',
});

export const DebuggerHeading = styled(Box)({
    fontWeight: 600,
    marginBottom: 6,
    color: '#64B5F6',
});

export const DebuggerRow = styled(Box)({
    display: 'flex',
    justifyContent: 'space-between',
});
