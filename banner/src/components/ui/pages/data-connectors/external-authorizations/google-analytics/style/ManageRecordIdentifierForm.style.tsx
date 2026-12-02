import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { styled, FormControl as MuiFormControl } from '@mui/material';
import Button from '@/components/ui/common/elements/input/Button/Index';
import MuiChip from '@/components/ui/common/elements/data-display/Chip';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';

export const AutoCompleteWithChip = styled(Autocomplete)({
    '&& .MuiInputBase-root': {
        minHeight: '38px',
        maxHeight: '100%',
        height: '100%',
    }
});

export const Container = styled(Box)({
    margin: '24px 32px 150px 32px',
    '& > div.MuiFormControl-root': {
        width: '100%'
    },
    label: {
        display: 'block',
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.primary.main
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

export const CheckboxContainer = styled(Box)({
    padding: '8px',
    display: 'flex',
    borderRadius: '4px',
    alignItems: 'center',
    marginBottom: '10px',
    border: '1px solid ' + theme.palette.athos.custom07,
    '&&& label': {
        marginBottom: '0px',
        marginLeft: '8px',
        fontSize: '14px',
        color: theme.palette.athos.custom02,
        'span': {
            color: theme.palette.athos.custom02
        }
    },
    '&& svg': {
        height: '24px',
        width: '24px'
    }
});

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    marginBottom: '8px',
    position: 'relative',
    '& label': {
        fontWeight: 400,
        fontsize: '12px',
        lineHeight: '28px',
        marginBottom: '8px',
        color: theme.palette.primary.main
    }
});

export const LabelBox = styled(Box)({
    flexGrow: 1,
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis'
});

export const IdBox = styled(Box)(({ theme }) => ({
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
    marginLeft: theme.spacing(2),
    color: theme.palette.text.secondary
}));

export const Title = styled(Box)({
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '28px',
    color: theme.palette.primary.main
});

export const DialogContainerBox = styled(Box)({
    minHeight: '500px',
    '@media(max-height: 810px)': {
        minHeight: 'auto',
    },
    '& > :first-of-type': {
        maxHeight: '560px',
        overflow: 'auto',
        '@media(max-height: 810px)': {
            maxHeight: '460px'
        },
        '@media(max-height: 715px)': {
            maxHeight: '360px'
        },
        '@media(max-height: 610px)': {
            maxHeight: '260px'
        },
        '@media(max-height: 510px)': {
            maxHeight: '160px'
        },
        '@media(max-height: 410px)': {
            maxHeight: '120px'
        },
        '@media(max-height: 350px)': {
            maxHeight: '70px'
        },
        '@media(max-height: 320px)': {
            maxHeight: '50px'
        }
    },
    '& > :nth-of-type(2)': {
        padding: '0 32px',
        button: {
            color: theme.palette.athos.custom03
        }
    }
});

export const Controls = styled(Box)({
    display: 'flex',
    justifyContent: 'space-between',
    '> div': {
        display: 'flex',
        gap: '10px',
        'button:first-of-type': {
            color: theme.palette.athos.custom03
        },
    }
});

export const ListOption = styled(Box)({
    fontSize: '14px',
    fontWeight: '400',
    'p': {
        fontSize: '12px',
        fontWeight: '400'
    }
});

export const AdminTitle = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    margin: '24px 32px 0px 32px',
    justifyContent: 'space-between',
    'svg': {
        color: theme.palette.deepOrange.dark4
    }
});

export const ButtonContainer = styled(Box)({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    '&& div': {
        gap: '10px',
        display: 'flex'
    }
});

export const ClearButton = styled(Button)({
    color: theme.palette.red.dark2,
    borderColor: theme.palette.red.dark2,
    '&:hover': {
        color: theme.palette.red.dark2,
        borderColor: theme.palette.red.dark2
    }
});
