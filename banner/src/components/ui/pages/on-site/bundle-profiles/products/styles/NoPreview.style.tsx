import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Title = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    display: 'inline-block',
    color: theme.palette.primary.main
});

export const NoPreviewAvailable = styled(Box)({
    flex: 1,
    gap: '12px',
    minHeight: 0,
    width: '100%',
    padding: '24px',
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'center',
    backgroundColor: theme.palette.athos.custom04,
    svg: {
        fontSize: '64px',
        color: theme.palette.red.dark2
    },
    'p:nth-of-type(1)': {
        fontSize: '16px',
        fontWeight: 600,
        color: theme.palette.primary.main
    },
    'p:nth-of-type(2)': {
        maxWidth: '50%',
        fontSize: '14px',
        fontWeight: 400,
        textAlign: 'center',
        color: theme.palette.athos.custom02
    }
});
export const Wrapper = styled(Box)({
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
});
