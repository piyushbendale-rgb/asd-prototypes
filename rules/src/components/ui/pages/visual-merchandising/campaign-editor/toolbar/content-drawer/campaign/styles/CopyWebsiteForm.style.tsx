import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { styled, FormControl as MuiFormControl } from '@mui/material';
import ListItem from '@/components/ui/common/elements/data-display/List/ListItem';

export const FormControlWrapper = styled(Box)({
    padding: '24px 32px 150px 32px'
});

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    marginBottom: '8px',
    position: 'relative',
    '& label': {
        fontWeight: 500,
        fontsize: '14px',
        lineHeight: '28px',
        marginBottom: '8px',
        color: theme.palette.primary.main
    }
});

export const Information = styled(Box)({
    marginBottom: '32px',
    'p:first-of-type': {
        fontSize: '16px',
        fontWeight: '500',
        lineHeight: '28px',
        marginBottom: '8px',
        color: theme.palette.primary.main,
    },
    'p:nth-of-type(2)': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '24px',
        color: theme.palette.athos.custom02
    },
});

export const Option = styled(ListItem)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    padding: theme.spacing(1, 2),
}));

export const LabelBox = styled(Box)({
    flexGrow: 1,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
});

export const IdBox = styled(Box)(({ theme }) => ({
    color: theme.palette.text.secondary,
    fontWeight: 'bold',
    marginLeft: theme.spacing(2),
    whiteSpace: 'nowrap',
}));
