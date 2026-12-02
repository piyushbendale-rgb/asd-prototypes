import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const Card = styled(Box)({
    width: '100%',
    maxWidth: '100%',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.athos.custom07}`,
    background: theme.palette.primary.contrastText,
    padding: '16px 24px',
    marginBottom: '16px',
    '& .MuiInputBase-root': {
        background: theme.palette.primary.contrastText,
    },
    '& > p:first-of-type': {
        color: theme.palette.primary.main,
        fontSize: '16px',
        fontWeight: 500,
        lineHeight: '150%',
        marginBottom: '10px'
    },
    '& > p:nth-of-type(2)': {
        color: theme.palette.athos.custom02,
        fontSize: '14px',
        fontWeight: 400,
        lineHeight: '22px',
        marginBottom: '10px'
    }
});

export const SubSection = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'shadow' && prop !== 'checked'
}
)<
    {
        shadow?: boolean,
        checked?: boolean
    }
>((
    {
        shadow = false,
        checked = false
    }
) => (
    {
        '& .MuiFormHelperText-root': {
            minHeight: '20px'
        },
        '& .MuiFormControl-root.MuiTextField-root': {
            backgroundColor: 'transparent'
        },
        ...(shadow ? (checked
            ? {
                borderRadius: '4px',
                background: 'rgba(33, 150, 243, 0.08)', //TODO: Not in the theme
                border: `1px solid ${theme.palette.athos.custom03}`
            }
            : {
                borderRadius: '4px',
                background: theme.palette.primary.contrastText,
                border: `1px solid ${theme.palette.athos.custom07}`
            })
            : {}
        )
    }
));

export const FieldBox = styled(Box)({
    display: 'flex',
    borderRadius: '4px',
    alignSelf: 'stretch',
    alignItems: 'center',
    padding: '0 8px 0 4px',
});

export const FieldBoxLabel = styled(Typography)({
    display: 'flex',
    alignItems: 'center',
    fontSize: '14px',
    fontWeight: 500,
    lineHeight: '150%',
    flexGrow: 1,
    color: theme.palette.athos.main
});

export const SectionBox = styled(Box)({
    padding: '8px',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.athos.custom07}`,
    alignSelf: 'stretch',
    alignItems: 'center',
    '& > p:first-of-type': {
        color: theme.palette.primary.main,
        fontSize: '12px',
        fontWeight: 400,
        lineHeight: '150%',
        marginBottom: '4px'
    }
});

export const FormControl = styled(MuiFormControl)({
    width: '48%',
    marginBottom: '8px',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    '& label': {
        fontSize: '14px',
        fontWeight: '600',
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.athos.custom02
    },
    '& .MuiFormHelperText-root': {
        marginTop: 0,
    },
    '& .MuiInputBase-input': {
        background: theme.palette.primary.contrastText
    }
});
