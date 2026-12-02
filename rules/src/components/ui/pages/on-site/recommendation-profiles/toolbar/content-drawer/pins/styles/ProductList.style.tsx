import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Note = styled(Box)({
    marginTop: '4px',
    padding: '8px',
    fontSize: '14px',
    fontWeight: '400',
    position: 'relative',
    color: theme.palette.athos.custom02,
    backgroundColor: theme.palette.dev.custom05,
    width: '100%',
    boxSizing: 'border-box',
    overflowWrap: 'break-word',
    whiteSpace: 'normal',
    minWidth: 0
});
