import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiTypography from '@/components/ui/common/elements/layout/Typography';

export const Container = styled(Box)({
    padding: '12px 22px',
    background: theme.palette.dev.custom05
});

export const Note = styled(MuiTypography)({
    fontSize: '12px',
    fontWeight: 400,
    lineHeight: '20px',
    overflow: 'visible',
    whiteSpace: 'normal',
    wordWrap: 'break-word',
    color: theme.palette.athos.custom02
});

export const Text = styled(MuiTypography)({
    fontSize: '12px',
    fontWeight: 400,
    lineHeight: '20px',
    overflow: 'visible',
    whiteSpace: 'normal',
    wordWrap: 'break-word',
    color: theme.palette.athos.custom02
});

export const Example = styled(MuiTypography)({
    fontSize: '12px',
    fontWeight: 400,
    lineHeight: '20px',
    overflow: 'visible',
    whiteSpace: 'normal',
    wordWrap: 'break-word',
    color: theme.palette.primary.main
});
