import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)(() => ({
    gap: '8px',
    height: '38px',
    display: 'flex',
    alignItem: 'center',
    borderRadius: '4px',
    alignSelf: 'stretch',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    background: theme.palette.dev.custom05,
    '&&& > p': {
        width: '100%',
        fontSize: '12px',
        fontWeight: '400',
        textAlign: 'center',
        color: theme.palette.athos.custom02,
    }
}));
