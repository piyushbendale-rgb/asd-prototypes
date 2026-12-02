import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const TabTitleContainer = styled(Typography)({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
});

export const TabTitle = styled(Typography)({
    padding: '16px',
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '28px',
    color: theme.palette.primary.main
});

export const TabDescription = styled(Typography)({
    padding: '16px',
    fontSize: '12px',
    fontWeight: '400',
    lineHeight: '22px',
    color: theme.palette.athos.custom02,
    borderBottom: `1px solid ${theme.palette.athos.custom07}`
});

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    label: {
        fontSize: '12px',
        fontWeight: '500',
        lineHeight: '28px',
        color: theme.palette.athos.custom02
    }
});

export const SectionTitle = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '28px',
    color: theme.palette.primary.main
});

export const Container = styled(Box)({
    gap: '16px',
    display: 'flex',
    justifyItems: 'space-between'
});

export const Note = styled(Box)({
    padding: '16px',
    fontSize: '14px',
    textWrap: 'wrap',
    fontWeight: '400',
    marginBottom: '8px',
    position: 'relative',
    color: theme.palette.athos.custom02,
    backgroundColor: theme.palette.dev.custom05
});
