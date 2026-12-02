import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { FormControl as MuiFormControl, styled } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const SectionTitle = styled(Typography)({
    fontSize: '16px',
    fontWeight: '400',
    color: theme.palette.primary.main,
});

export const SectionSubtitle = styled(Typography)({
    fontSize: '14px',
    marginTop: '1px',
    color: theme.palette.greyColor.dark2,
});

export const Section = styled(Box)({
    display: 'flex',
    padding: '22px 0px',
    flexDirection: 'column',
    justifyContent: 'space-between',
    '&& .MuiFormControlLabel-label': {
        color: theme.palette.black.light,
        fontSize: '14px',
        fontWeight: '600'
    },
});

export const TagInput = styled(Box)({
    display: 'flex',
    marginTop: '8px',
    alignItems: 'baseline',
    flexDirection: 'column',
    '&& .MuiSelect-select': {
        width: '162px',
        height: '40px'
    },
    '& .MuiInputBase-root': {
        height: '40px'
    },
});

export const TagSection = styled(Box)({
    marginTop: '10px',
    p: {
        fontSize: '16px',
        fontWeight: '400',

        color: theme.palette.greyColor.dark2,
    },
    '& .MuiFormHelperText-root': {
        fontSize: '12px'
    }
});

export const Note = styled(Box)({
    gap: '6px',
    width: '100%',
    padding: '12px 32px',
    height: 'max-content',
    display: 'inline-flex',
    justifyContent: 'start',
    alignItems: 'flex-start',
    background: '#FFF3E0', // TODO:Color not available in pallette
    '& span': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.primary.main,
    },
    '& p': {
        fontSize: '14px',
        fontWeight: '600',
        lineHeight: '22px',
        whiteSpace: 'normal',
        color: theme.palette.black.dark5
    }
});

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    position: 'relative',
    '& label': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.primary.main,
    }
});

export const DialogContainerBox = styled(Box)({
    minHeight: 'auto',
    maxHeight: '500px',
    padding: '24px 32px 24px 32px',
    '@media(max-height: 810px)': {
        minHeight: 'auto',
    },
    '& > :first-of-type': {
        maxHeight: '560px',
        overflow: 'auto',
        '@media(max-height: 810px)': {
            maxHeight: '460px',
        },
        '@media(max-height: 715px)': {
            maxHeight: '360px',
        },
        '@media(max-height: 610px)': {
            maxHeight: '260px',
        },
        '@media(max-height: 510px)': {
            maxHeight: '160px',
        }
    },
    '& > :nth-of-type(2)': {
        padding: '0 32px'
    }
});
