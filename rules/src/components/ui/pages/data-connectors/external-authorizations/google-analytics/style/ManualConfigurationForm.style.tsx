import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { styled, FormControl as MuiFormControl } from '@mui/material';
import ListItem from '@/components/ui/common/elements/data-display/List/ListItem';

export const Container = styled(Box)({
    gap: '20px',
    display: 'flex',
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

export const CheckboxContainer = styled(Box)({
    padding: '8px',
    display: 'flex',
    borderRadius: '4px',
    alignItems: 'center',
    marginBottom: '10px',
    border: '1px solid ' + theme.palette.athos.custom07,
    label: {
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

export const DoubleFields = styled(Box)({
    gap: '20px',
    width: '100%',
    display: 'flex',
    flexWrap: 'wrap',
    '&&& > div.MuiFormControl-root': {
        width: '48.8%'
    }
});

export const FormControlWrapper = styled(Box)({
    padding: '8px',
    borderRadius: '4px',
    margin: '24px 32px 150px 32px',
    border: '1px solid ' + theme.palette.athos.custom07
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

export const Information = styled(Box)({
    marginBottom: '32px',
    'p:first-of-type': {
        fontSize: '16px',
        fontWeight: '500',
        lineHeight: '28px',
        marginBottom: '8px',
        color: theme.palette.primary.main
    },
    'p:nth-of-type(2)': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '24px',
        color: theme.palette.athos.custom02
    },
});

export const Option = styled(ListItem)(({ theme }) => ({
    width: '100%',
    display: 'flex',
    fontSize: '14px',
    borderRadius: '4px',
    alignItems: 'center',
    marginBottom: '12px',
    padding: theme.spacing(1, 2),
    justifyContent: 'space-between',
    color: theme.palette.athos.custom02,
    background: theme.palette.main.contrastText,
    border: '1px solid ' + theme.palette.athos.custom07,
    'svg': {
        width: '16px',
        height: '16px',
        cursor: 'pointer',
        color: theme.palette.red.dark2
    }
}));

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

export const Note = styled(Box)({
    gap: '6px',
    width: '100%',
    fontSize: '12px',
    marginTop: '24px',
    fontWeight: '500',
    lineHeight: '22px',
    padding: '12px 22px',
    height: 'max-content',
    display: 'inline-flex',
    justifyContent: 'start',
    alignItems: 'flex-start',
    color: theme.palette.primary.main,
    background: '#FFF4E5', //TODO: Color not available in palette
});

export const ScrollableBox = styled(Box)({
    overflowY: 'auto',
    maxHeight: '200px',
    borderRadius: '4px',
    padding: '8px 4px 8px 8px',
    background: theme.palette.dev.custom05
});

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
