import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Container = styled(Box)({
    padding: '16px'
});

export const DragWrapper = styled(Box)({
    width: '100%',
    marginBottom: '10px',
    p: {
        whiteSpace: 'break-spaces'
    }
});

export const FacetSection = styled(Box)({
    padding: '12px',
    width: '100%',
    background: theme.palette.dev.custom05,
    p: {
        padding: '0',
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '150%',
        textAlign: 'center',
        whiteSpace: 'normal',
        color: theme.palette.athos.custom02,
    }
});

export const FacetLabel = styled(Typography)({
    fontSize: '14px',
    fontWeight: 400,
    lineHeight: '20px',
    padding: '8px 12px',
    color: theme.palette.greyColor.dark
});

export const Section = styled(Box)({
    display: 'flex',
    padding: '0 0 15px 0',
    justifyContent: 'space-between',
    '& .MuiSwitch-root': {
        marginRight: '24px'
    },
    '&& .MuiFormControlLabel-label': {
        fontSize: '14px',
        fontWeight: '400',
        color: theme.palette.black.light,
    },
    svg: {
        width: '16px',
        height: '16px',
        color: theme.palette.primary.main,
    },
});

export const SectionTitle = styled(Typography)({
    fontSize: '14px',
    fontWeight: '400',
    color: theme.palette.primary.main,
});
