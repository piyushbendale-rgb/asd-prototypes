import theme from '@/components/theme';
import { Box, styled } from '@mui/material';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';
import ListItem from '@/components/ui/common/elements/data-display/List/ListItem';

export const Container = styled(Box)({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    height: '100%',
    'p:first-of-type': {
        color: theme.palette.primary.main,
        textAlign: 'left',
        fontSize: '24px',
        fontWeight: 500,
        lineHeight: '32px',
        marginBottom: '10px'
    },
    'p:last-of-type': {
        color: theme.palette.athos.custom02,
        textAlign: 'left',
        fontSize: '16px',
        fontWeight: 500,
        lineHeight: '24px',
        marginBottom: '32px'
    },
    '[data-dialog="action"]': {
        alignSelf: 'flex-end'
    },
});

export const Option = styled(ListItem)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    padding: theme.spacing(1, 2),
}));

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    position: 'relative',
    padding: '24px 0px',
    '& label': {
        fontWeight: 500,
        fontsize: '14px',
        lineHeight: '28px',
        marginBottom: '8px',
        color: theme.palette.primary.main
    }
});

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
