import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const ScriptContainer = styled(Box)({
    padding: '16px'
});

export const ScriptBlock = styled(Box)({
    padding: '16px',
    marginBottom: '16px',
    borderRadius: '4px',
    backgroundColor: theme.palette.dev.custom05
});

export const ScriptBlockHeader = styled(Box)({
    display: 'flex',
    marginBottom: '12px',
    alignItems: 'flex-start',
    justifyContent: 'space-between'
});

export const ScriptBlockLabel = styled(Typography)({
    fontSize: '16px',
    fontWeight: '500',
    color: theme.palette.primary.main
});

export const ScriptBlockHint = styled(Typography)({
    fontSize: '14px',
    fontWeight: '400',
    color: theme.palette.athos.custom02
});

export const CodeSurface = styled(Box)({
    padding: '16px',
    fontSize: '14px',
    overflowX: 'auto',
    lineHeight: '20px',
    whiteSpace: 'pre',
    borderRadius: '4px',
    backgroundColor: theme.palette.athos.custom09,
    color: theme.palette.athos.custom10,
    border: `1px solid ${theme.palette.athos.custom07}`,
});

export const HighlightedEntry = styled(Box)({
    gap: '16px',
    display: 'flex',
    padding: '16px 16px 16px 0',
    whiteSpace: 'pre',
    borderRadius: '4px',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    backgroundColor: theme.palette.yellow.light4,
    '& .MuiButton-root': {
        backgroundColor: theme.palette.primary.contrastText
    }
});

export const CodeRow = styled(Box)({
    gap: '16px',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    '& .MuiButton-root': {
        backgroundColor: theme.palette.primary.contrastText
    }
});
