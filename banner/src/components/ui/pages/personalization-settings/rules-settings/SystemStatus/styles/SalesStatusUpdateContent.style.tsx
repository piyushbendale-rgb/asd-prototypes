import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const StatusLabel = styled(Typography)({
    width: '100%',
    fontSize: '14px',
    fontWeight: '500',
    color: theme.palette.athos.custom02,
    span: {
        fontWeight: 400,
        fontSize: '14px',
        marginLeft: '4px',
    }
});

export const Heading = styled(Typography)({
    fontWeight: 600,
    color: theme.palette.athos.main
});

export const Container = styled(Box)({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
});

export const ContentSection = styled(Box)({
    display: 'flex',
    maxWidth: '70%',
    flexDirection: 'column',
});

export const ButtonSection = styled(Box)({
    display: 'flex',
    alignItems: 'center',
});
