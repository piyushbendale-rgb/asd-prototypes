import { alpha, styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const NoDataContainer = styled(Box)({
    marginBottom: '8px',
});

export const NoteBox = styled(Box)({
    gap: '8px',
    width: '100%',
    display: 'flex',
    borderRadius: '4px',
    marginBottom: '10px',
    padding: '12px 16px',
    boxSizing: 'border-box',
    alignItems: 'flex-start',
    backgroundColor: alpha(theme.palette.red.dark2, 0.08),
    p: {
        fontWeight: 400,
        fontSize: '12px',
        lineHeight: '18px',
        whiteSpace: 'normal',
        wordBreak: 'break-word',
        overflowWrap: 'break-word',
        color: theme.palette.athos.custom02
    },
});
