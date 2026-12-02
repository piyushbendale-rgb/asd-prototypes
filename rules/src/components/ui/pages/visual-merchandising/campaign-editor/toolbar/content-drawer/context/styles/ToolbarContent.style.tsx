import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { FormControl as MuiFormControl, styled } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CommonTab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const Container = styled(Box)({
    '& > :first-of-type': {
        width: '100%',
        padding: '8px 10px 0',
        borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    }
});

export const SectionTitle = styled(Typography)({
    fontSize: '16px',
    fontWeight: '500',
    color: theme.palette.primary.main,
});

export const SectionSubtitle = styled(Typography)({
    fontSize: '12px',
    fontWeight: '400',
    color: theme.palette.athos.custom02,
});

export const Section = styled(Box)({
    display: 'flex',
    padding: '16px',
    flexDirection: 'column',
    justifyContent: 'space-between',
    '&& .MuiFormControlLabel-label': {
        fontSize: '14px',
        fontWeight: '600',
        color: theme.palette.black.light,
    },
});

export const QuerySection = styled(Box)({
    p: {
        fontSize: '16px',
        fontWeight: '400',

        color: theme.palette.greyColor.dark2,
    }
});

export const QueryForm = styled(Box)({
    gap: '16px',
    display: 'flex',
    marginTop: '16px',
    alignItems: 'baseline',
    '& .MuiSelect-select': {
        width: '162px'
    },
    '& .MuiInputBase-root': {
        height: '40px'
    },
    p: {
        color: theme.palette.primary.main,
    }
});

export const SegmentForm = styled(Box)({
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

export const SegmentSection = styled(Box)({
    marginTop: '10px',
    p: {
        fontSize: '16px',
        fontWeight: '400',
        color: theme.palette.greyColor.dark2,
    }
});

export const Dialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ':not(.MuiDialog-paperFullScreen)': {
            margin: '10px',
            width: '896px',
            height: 'auto',
            maxWidth: '896px',
            overflowX: 'hidden',
            maxHeight: 'calc(100% - 10px)'
        }
    },
    '& .MuiDialogTitle-root': {
        width: '896px',
        display: 'flex',
        fontSize: '20px',
        fontWeight: '500',
        lineHeight: '32px',
        padding: '24px 32px',
        alignItems: 'flex-start',
        color: theme.palette.primary.main,
        borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    },
    '& .MuiDialogContent-root': {
        padding: '0px'
    }
});

export const TagDialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ':not(.MuiDialog-paperFullScreen)': {
            margin: '10px',
            width: '896px',
            height: 'auto',
            maxWidth: '896px',
            overflowX: 'hidden',
            maxHeight: 'calc(100% - 10px)'
        }
    },
    '& .MuiDialogTitle-root': {
        width: '896px',
        display: 'flex',
        fontSize: '20px',
        fontWeight: '500',
        lineHeight: '32px',
        padding: '24px 32px',
        alignItems: 'flex-start',
        color: theme.palette.primary.main,
        borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    },
    '& .MuiDialogContent-root': {
        padding: '0px'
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

export const FormControlWrapper = styled(Box)({
    padding: '24px 32px 150px 32px',
    '&&& .MuiAutocomplete-popper': {
        boxShadow: 'none',

    },
    '& .MuiPopper-root': {
        boxShadow: 'none',
    },
    '& .MuiPaper-root': {
        boxShadow: 'none',
    }
});

export const Tab = styled(CommonTab, {
    shouldForwardProp: (prop) => prop !== 'isConflict',
})<
    {
        isConflict?: boolean
    }
>(
    (
        {
            isConflict
        }
    ) => (
        {
            textTransform: 'none',
            backgroundColor: isConflict ? theme.palette.red.light5 : 'rgb(244, 249, 255)',
            // color: theme.palette.primary.main, 
            '&&.Mui-selected': {
                backgroundColor: isConflict ? theme.palette.red.light4 : theme.palette.blueGrey.light5,
                // color: isConflict ? theme.palette.primary.contrastText : theme.palette.primary.main,
            }
        }
    )
);
