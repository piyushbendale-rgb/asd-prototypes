import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';
import ListSubheader from '@/components/ui/common/elements/data-display/List/ListSubheader';

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    label: {
        fontSize: '12px',
        fontWeight: '500',
        lineHeight: '28px',
        color: theme.palette.athos.custom02,
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
    },
    '& .MuiFormHelperText-root': {
        whiteSpace: 'normal',
    },

});

export const SubHeader = styled(ListSubheader)({
    fontSize: '12px !important',
    borderBottom: `1px solid ${theme.palette.athos.custom07}`,
    span: {
        opacity: '0.5'
    }
});

export const FieldsRow = styled(Box)({
    gap: '16px',
    display: 'flex'
});

export const NarrowFormControl = styled(FormControl)({
    maxWidth: '150px'
});
