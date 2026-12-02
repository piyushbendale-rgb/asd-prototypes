import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';
import ListSubheader from '@/components/ui/common/elements/data-display/List/ListSubheader';

export const TabDescription = styled(Box)({
    marginTop: '16px',
    '& p:nth-of-type(1)': {
        textWrap: 'wrap',
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '28px',
        color: theme.palette.primary.main
    },
    '& p:nth-of-type(2)': {
        textWrap: 'wrap',
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '22px',
        color: theme.palette.athos.custom02
    }
});

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    marginTop: '16px',
    label: {
        fontSize: '12px',
        fontWeight: '500',
        lineHeight: '28px',
        color: theme.palette.athos.custom02
    }
});

export const SubHeader = styled(ListSubheader)({
    fontSize: '12px !important',
    borderBottom: `1px solid ${theme.palette.athos.custom07}`,
    span: {
        opacity: '0.5'
    }
});
