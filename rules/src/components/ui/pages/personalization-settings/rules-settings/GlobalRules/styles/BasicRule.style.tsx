import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiChip from '@/components/ui/common/elements/data-display/Chip';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';
import AutocompleteWithAddRule from '@/components/ui/common/autocomplete-with-add/AutocompleteWithAdd';

export const ChipContainer = styled(Box)({
    display: 'flex',
    gap: '4px',
    alignItems: 'center',
    maxWidth: '100%',
    minWidth: 0,
    '& .MuiTooltip-tooltip': {
        maxWidth: 'min(832px, calc(100vw - 20px))',
        position: 'relative',
        left: '12px',
    },
});

export const Chip = styled(MuiChip)({
    height: 'auto',
    minHeight: '22px',
    fontSize: '12px',
    fontWeight: '400',
    lineHeight: '150%',
    borderRadius: '4px',
    margin: '0 !important',
    color: theme.palette.primary.contrastText,
    background: theme.palette.primary.main,
    svg: {
        fill: theme.palette.primary.contrastText
    }
});

export const MultiFieldContainer = styled(Box)({
    gap: '24px',
    display: 'flex',
    padding: 0,
    input: {
        backgroundColor: theme.palette.primary.contrastText
    },
    '& .MuiInputBase-root': {
        backgroundColor: theme.palette.primary.contrastText
    },
});

export const StyledFormControl = styled(MuiFormControl)<
    {
        width: string;
    }
>(
    (
        {
            width
        }
    ) => (
        {
            width,
            padding: '0px',
            position: 'relative',
            '@media (max-height: 670px)': {
                padding: 0,
            },
            '& label': {
                fontSize: '14px',
                fontWeight: '500',
                lineHeight: '28px',
                marginBottom: '8px',
                color: theme.palette.athos.custom06
            },
            '& div.MuiAutocomplete-root': {
                '& div.MuiFormControl-root': {
                    '& > div:nth-of-type(1)': {
                        height: 'auto !important'
                    },
                },
            },
        }
    )
);

export const AutocompleteWithAdd = styled(AutocompleteWithAddRule)({
    '&& .MuiInputBase-root.MuiAutocomplete-inputRoot': {
        flexWrap: 'wrap',
        overflow: 'hidden',
        paddingRight: '16px'
    },
    '&& .MuiAutocomplete-input': {
        minWidth: '160px',
        flexGrow: 1,
        alignSelf: 'center',
    },
    '&& .MuiChip-root': {
        maxWidth: '100%',
        minWidth: 0,
    },
    '&& .MuiChip-label': {
        whiteSpace: 'normal',
        overflowWrap: 'anywhere',
        wordBreak: 'break-word',
        textAlign: 'left',
        paddingTop: '4px',
        paddingBottom: '4px',
    },
});
