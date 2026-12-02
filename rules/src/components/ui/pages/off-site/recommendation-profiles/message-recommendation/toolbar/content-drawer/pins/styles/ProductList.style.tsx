import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Note = styled(Box)({
    minWidth: 0,
    width: '100%',
    padding: '8px',
    marginTop: '4px',
    fontSize: '14px',
    fontWeight: '400',
    position: 'relative',
    whiteSpace: 'normal',
    boxSizing: 'border-box',
    overflowWrap: 'break-word',
    color: theme.palette.athos.custom02,
    backgroundColor: theme.palette.dev.custom05
});
