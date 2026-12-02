import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiChip from '@/components/ui/common/elements/data-display/Chip';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';

export const TitleBox = styled(Box)({
    gap: '10px',
    display: 'flex',
    alignItems: 'center',
    alignSelf: 'stretch'
});

export const Title = styled(Typography)({
    flexGrow: 1,
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '28px',
    color: theme.palette.athos.main
});

export const CollapseButton = styled(IconButton)({
});

export const SubSection = styled(Box)({
    padding: '8px',
    margin: '8px 20px',
    borderRadius: '4px',
    background: 'rgba(33, 150, 243, 0.08)',
    border: `1px solid ${theme.palette.athos.custom03}`,
    '& .MuiFormHelperText-root': {
        minHeight: 'auto'
    },
    '& .MuiOutlinedInput-root': {
        background: theme.palette.primary.contrastText
    }
});

export const SubSectionSwatch = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'shadow' && prop !== 'checked',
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
        margin: 0,
        padding: '8px',
        borderBottom: `1px solid ${theme.palette.athos.custom07}`,
        '& .MuiFormHelperText-root': {
            minHeight: 'auto'
        },
        ...(shadow ? (checked
            ? {
                borderRadius: '4px',
                background: 'rgba(33, 150, 243, 0.08)',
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

export const InputLabel = styled(Typography)({
    display: 'flex',
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '150%',
    marginBottom: '4px',
    alignItems: 'center',
});

export const Note = styled(Box)({
    gap: '6px',
    width: '100%',
    padding: '8px',
    display: 'inline-flex',
    justifyContent: 'start',
    alignItems: 'flex-start',
    background: '#FFF3E0', // TODO: Color not available in palette
    '& p': {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '18px',
        color: theme.palette.greyColor.dark2,
    }
});

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    marginBottom: '8px',
    position: 'relative',
    '& label': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        margin: '8px 0',
        color: theme.palette.primary.main
    },
    '& .MuiOutlinedInput-root': {
        background: theme.palette.primary.contrastText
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

export const VariantsGrouping = styled(Box)({
    margin: '8px 20px',
    borderRadius: '4px',
    marginBottom: '16px',
    border: `1px solid ${theme.palette.athos.custom07}`,
    '& > div:not(:first-of-type)': {
        margin: '8px',
        position: 'relative'
    }
});

export const Divider = styled('hr')({
    margin: 0,
    border: 'none',
    borderBottom: `1px solid ${theme.palette.athos.custom07}`
});
