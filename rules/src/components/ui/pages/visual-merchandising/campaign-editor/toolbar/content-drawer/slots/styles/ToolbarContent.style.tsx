import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const Container = styled(Box)({
    width: '100%',
    height: '100%',
    display: 'flex',
    position: 'relative',
    flexDirection: 'column',
    padding: '16px 16px 0 16px'
});

export const SectionHeader = styled(Typography)({
    fontSize: 14,
    fontWeight: 500,
    lineHeight: '150%',
    marginBottom: '12px',
    color: theme.palette.athos.main
});

export const SlotBox = styled(Box)({
    width: '100%',
    borderRadius: '4px',
    marginBottom: '16px',
    border: `1px solid ${theme.palette.athos.custom08}`
});

export const SlotHeader = styled(Box)({
    width: '100%',
    padding: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    'div': {
        gap: '8px',
        display: 'flex',
        alignItems: 'center',
    },
    '> div:first-of-type': {
        width: '100%'
    },
    'p': {
        gap: '4px',
        fontWeight: 400,
        display: 'flex',
        fontSize: '12px',
        alignItems: 'center',
        color: theme.palette.athos.custom02
    },
    'svg': {
        height: '16px',
        width: '16px',
        cursor: 'pointer'
    },
    'svg:first-of-type': {
        width: '16px',
        height: '16px',
        cursor: 'pointer',
        color: theme.palette.primary.main
    },
    'svg:last-of-type': {
        width: '16px',
        height: '16px',
        cursor: 'pointer',
        color: theme.palette.dev.custom03
    },
    '&&& .MuiOutlinedInput-root': {
        width: '100%',
        height: '26px',
        marginLeft: '8px',
        marginRight: '12px',
        'fieldset': {
            border: `1px solid ${theme.palette.black.light4}`
        }
    },
    '& .MuiFormHelperText-root': {
        left: 8,
        bottom: 0,
        margin: 0,
        fontSize: '12px',
        lineHeight: '14px',
        position: 'absolute',
    },
});

export const CircleIcons = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'backgroundColor'
    }
)<
    {
        backgroundColor?: string,

    }
>(
    (
        {
            backgroundColor
        }
    ) => (
        {
            width: '20px',
            height: '20px',
            display: 'flex',
            borderRadius: '50%',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: alpha(backgroundColor || theme.palette.secondary.main, 0.1),
            '& span':
            {
                lineHeight: 1,
                fontWeight: 500,
                fontSize: '12px',
                color: backgroundColor || theme.palette.secondary.main
            },
        }
    )
);

export const SlotContent = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'backgroundColor'
    }
)<
    {
        backgroundColor: string,

    }
>(
    (
        {
            backgroundColor
        }
    ) => (
        {
            gap: '4px',
            padding: '8px',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: alpha(backgroundColor, 0.1),
            '> div': {
                padding: '4px 0px',
                borderRadius: '4px',
                backgroundColor: theme.palette.primary.contrastText,
                border: `1px solid ${theme.palette.athos.custom08}`
            },
            'p': {
                gap: '4px',
                fontWeight: 400,
                display: 'flex',
                fontSize: '12px',
                alignItems: 'center',
                color: theme.palette.athos.main,
            },
            'button': {
                marginTop: '4px'
            }
        }
    )
);

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    padding: '0 16px',
    marginBottom: '4px',
    position: 'relative',
    '& label': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.primary.main
    }
});

export const ActionButtonContainer = styled(Box)({
    padding: '8px 0',
    backgroundColor: theme.palette.primary.contrastText,
    borderTop: `1px solid ${theme.palette.athos.custom08}`,
    'p': {
        fontSize: '12px',
        fontWeight: '400',
        marginTop: '10px',
        textAlign: 'center',
        whiteSpace: 'normal',
        color: theme.palette.athos.custom02
    }
});

export const NoteBox = styled(Box)({
    gap: '8px',
    width: '100%',
    display: 'flex',
    borderRadius: '4px',
    marginTop: '-4px',
    marginBottom: '10px',
    padding: '12px 16px',
    boxSizing: 'border-box',
    alignItems: 'flex-start',
    backgroundColor: alpha(theme.palette.red.dark2, 0.08),
    p: {
        fontWeight: 400,
        fontSize: '12px',
        lineHeight: '18px',
        whiteSpace: 'normal',
        wordBreak: 'break-word',
        overflowWrap: 'break-word',
        color: theme.palette.athos.custom02
    },
});

export const ErrorBox = styled(Box)({
    gap: '8px',
    width: '100%',
    display: 'flex',
    marginTop: '8px',
    borderRadius: '4px',
    marginBottom: '10px',
    padding: '12px 16px',
    boxSizing: 'border-box',
    alignItems: 'flex-start',
    backgroundColor: '#FDEDED',
    p: {
        fontWeight: 400,
        fontSize: '12px',
        lineHeight: '18px',
        whiteSpace: 'normal',
        wordBreak: 'break-word',
        overflowWrap: 'break-word',
        color: theme.palette.red.dark3
    }
});
