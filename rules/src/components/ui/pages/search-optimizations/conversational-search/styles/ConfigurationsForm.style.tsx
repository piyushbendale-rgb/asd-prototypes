import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import CustomNoDataBox from '@/components/ui/common/no-data-box/Index';
import MuiChip from '@/components/ui/common/elements/data-display/Chip';
import Button from '@/components/ui/common/elements/input/Button/Index';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const Container = styled(Box)({
    padding: '16px 24px',
});

export const AddButton = styled(Button)({
    height: '26px',
    marginRight: '8px',
    padding: '2px 12px'
});

export const FormControl = styled(MuiFormControl)({
    width: '90%',
    display: 'block',
    paddingBottom: '24px',
    '& label': {
        fontSize: '16px',
        fontWeight: '500',
        lineHeight: '28px',
        color: theme.palette.primary.main,
        marginBottom: '4px',
        span: {
            color: theme.palette.red.dark2
        }
    },
    '& > p:first-of-type': {
        marginTop: '4px',
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '22px',
        marginBottom: '12px',
        color: theme.palette.athos.custom02,
    },
    '& > div > p': {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '18px',
        marginTop: '4px',
        color: theme.palette.red.accent2,
    },
});

export const ChipItems = styled(Box)({
    gap: '4px',
    display: 'flex',
    flexWrap: 'wrap',
    marginBottom: '4px',
    borderRadius: '4px',
    background: theme.palette.athos.custom07
});

export const NoDataBox = styled(CustomNoDataBox)({
    '&&& > p': {
        margin: 0
    }
});

export const Chip = styled(MuiChip)({
    height: '24px',
    fontSize: '12px',
    padding: '0 8px',
    margin: '7px 4px',
    fontWeight: '500',
    lineHeight: '20px',
    borderRadius: '4px',
    color: theme.palette.primary.main,
    background: theme.palette.primary.contrastText,
    svg: {
        fill: theme.palette.primary.main
    }
}
);
