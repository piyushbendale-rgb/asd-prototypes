import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const SwitchBox = styled(Box)({
    display: 'flex',
    minHeight: '68px',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTop: `1px solid ${theme.palette.athos.custom08}`,
    '& > p:nth-of-type(1)': {
        fontSize: '14px',
        fontWeight: '600',
        lineHeight: '22px',
        color: theme.palette.athos.custom02
    },
    '& label': {
        paddingLeft: '20px'
    }
});

export const SectionTitle = styled(Typography)({
    margin: 0,
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '22px',
    paddingLeft: '10px',
    color: theme.palette.athos.custom02
});

export const SectionSubTitle = styled(Typography)({
    fontSize: '12px',
    marginTop: '4px',
    fontWeight: '400',
    lineHeight: '18px',
    paddingLeft: '10px',
    color: theme.palette.athos.custom02
});

export const Section = styled(Box)({
    width: '100%',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.athos.custom07}`
});

export const Container = styled(Box)({
    width: '100%',
    minHeight: 'calc(100vh - 176px)',
    background: theme.palette.dev.custom05,
    '& > :first-of-type': {
        width: 'auto',
        margin: '0 24px',
    }
});

export const StatusContainer = styled(Box)({
    gap: '12px',
    right: '24px',
    display: 'flex',
    position: 'absolute',
    marginBottom: '12px',
    alignItems: 'center',
});

export const Content = styled(Box)({
    width: '100%',
    padding: '24px',
    borderRadius: '4px',
    background: theme.palette.primary.contrastText
});
