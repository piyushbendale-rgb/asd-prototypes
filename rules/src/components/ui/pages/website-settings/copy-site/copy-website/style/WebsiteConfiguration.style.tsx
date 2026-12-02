import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiChip from '@/components/ui/common/elements/data-display/Chip';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';

export const Container = styled(Box)({
    maxWidth: '920px',
    margin: '0 auto'
});

export const TitleBox = styled(Box)({
    marginBottom: '8px',
    '& > p:nth-of-type(1)': {
        fontSize: '16px',
        fontWeight: '500',
        lineHeight: '28px',
        color: theme.palette.athos.main
    },
    '& > p:nth-of-type(2)': {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.athos.custom02
    }
});

export const WebsiteInfo = styled(Box)({
    maxWidth: '100%',
    borderRadius: '4px',
    margin: '0 0 20px 0',
    border: `1px solid ${theme.palette.athos.custom08}`
});

export const Title = styled(Box)({
    padding: '16px',
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '28px',
    color: theme.palette.athos.main,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`
});

export const Content = styled(Box)({
    gap: '20px',
    padding: '16px',
    display: 'flex',
    flexWrap: 'wrap'
});

export const Item = styled(Box)({
    width: '31%',
    '& > p:nth-of-type(1)': {
        fontSize: '12px',
        fontWeight: '500',
        lineHeight: '150%',
        textTransform: 'uppercase',
        color: theme.palette.athos.custom13
    },
    '& > p:nth-of-type(2)': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '150%',
        color: theme.palette.athos.custom02
    }
});

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    position: 'relative',
    '& label': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.primary.main
    }
});

export const AutoCompleteWithChip = styled(Autocomplete)({
    '&& .MuiInputBase-root': {
        height: '100%',
        minHeight: '38px',
        maxHeight: '100%'
    }
});

export const Chip = styled(MuiChip)({
    height: '22px',
    fontSize: '12px',
    fontWeight: '400',
    lineHeight: '150%',
    borderRadius: '4px',
    margin: '0 !important',
    color: theme.palette.red.contrastText,
    background: theme.palette.primary.main,
    svg: {
        fill: theme.palette.red.contrastText
    }
});

export const WarningNote = styled(Box)({
    gap: '6px',
    width: '100%',
    display: 'flex',
    flexShrink: '0',
    fontSize: '14px',
    minHeight: '46px',
    maxHeight: '96px',
    fontWeight: '400',
    lineHeight: '150%',
    borderRadius: '4px',
    alignItems: 'center',
    padding: '12px 20px',
    backgroundColor: theme.palette.orange.light5
});
