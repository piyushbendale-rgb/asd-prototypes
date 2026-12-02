import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiChip from '@/components/ui/common/elements/data-display/Chip';
import ListItem from '@/components/ui/common/elements/data-display/List/ListItem';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';

export const TabContentBox = styled(Box)({
    width: '100%',
    display: 'flex',
    padding: '16px 24px 5px',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    '& > div:nth-of-type(1)': {
        padding: '0 10px 12px 0',
        '& > :first-of-type': {
            width: '100%',
            fontSize: '16px',
            fontWeight: '500',
            lineHeight: '28px',
            color: theme.palette.primary.main,
        },
        '& > :nth-of-type(2)': {
            width: '100%',
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '22px',
            color: theme.palette.athos.custom02
        }
    }
});

export const Container = styled(Box)({
    gap: '20px',
    width: '924px',
    display: 'block',
    padding: '2px 24px',
    '& > div.MuiFormControl-root': {
        width: '100%'
    },
    label: {
        display: 'block',
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.primary.main
    }
});

export const DoubleFields = styled(Box)({
    gap: '8px',
    width: '100%',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    '&&& > div.MuiFormControl-root': {
        width: '49%'
    }
});

export const AutoCompleteWithChip = styled(Autocomplete)({
    '&& .MuiInputBase-root': {
        minHeight: '38px',
        maxHeight: '100%',
        height: '100%',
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
export const Option = styled(ListItem)(({ theme }) => ({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(1, 2),
    justifyContent: 'space-between',
    '& > div:nth-of-type(1)': {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    }
}));

export const LabelBox = styled(Box)({
    flexGrow: 1,
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
});

export const IdBox = styled(Box)(({ theme }) => ({
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
    marginLeft: theme.spacing(2),
    color: theme.palette.text.secondary,
}));
