import styled from '@emotion/styled';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Section = styled(Box)({
    width: '100%',
    padding: '16px',
    display: 'flex',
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
        cursor: 'pointer',
        color: theme.palette.primary.main
    },
});

export const SectionTitle = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '150%',
    color: theme.palette.primary.main
});

export const Note = styled(Box)({
    padding: '12px 22px',
    width: 'calc(100% - 32px)',
    margin: '16px',
    background: theme.palette.dev.custom05,
    p: {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '150%',
        whiteSpace: 'normal',
        color: theme.palette.athos.custom02,
    }
});
