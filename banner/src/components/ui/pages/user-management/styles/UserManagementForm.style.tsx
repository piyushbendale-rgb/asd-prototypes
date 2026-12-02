import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const CheckBoxItem = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'shadow' && prop !== 'checked' && prop !== 'disabled',
}
)<
    {
        shadow?: boolean;
        checked?: boolean;
        disabled?: boolean;
    }>((
        {
            shadow = false,
            checked = false,
            disabled = false,
        }
    ) => (
        {
            margin: '16px 0',
            width: '50%',
            display: 'flex',
            alignItems: 'center',
            padding: '0 8px 0 4px',
            borderRadius: '4px',

            '& .MuiFormHelperText-root': {
                minHeight: 'auto',
            },

            ...(shadow &&
                (disabled
                    ? {
                        background: 'rgba(0, 0, 0, 0.04)',
                        border: '1px solid transparent',
                        opacity: 0.6,
                    }
                    : checked
                        ? {
                            background: 'rgba(33, 150, 243, 0.08)',
                            border: `1px solid ${theme.palette.athos.custom03}`,
                        }
                        : {
                            background: theme.palette.primary.contrastText,
                            border: `1px solid ${theme.palette.athos.custom07}`,
                        }
                )
            ),
        }
    )
    );

export const FieldBoxLabel = styled(Typography)({
    display: 'flex',
    fontSize: '14px',
    fontWeight: 500,
    lineHeight: '150%',
    flexGrow: 1,
    color: theme.palette.athos.main
});

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    position: 'relative',
    padding: '8px 32px',
    '@media (max-height: 670px)': {
        padding: '8px 32px',
    },
    '& label': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.primary.main,
    },
    '& .MuiFormHelperText-root': {
        minHeight: 0,
    },
});

export const Container = styled(Box)({
    display: 'flex',
    gap: '8px',

    '& > :first-of-type': {
        paddingLeft: '32px',
    },

    '& > :last-of-type': {
        paddingRight: '32px',
    },
});

export const Title = styled(Typography)({
    display: 'flex',
    fontSize: '14px',
    fontWeight: 500,
    lineHeight: '150%',
    color: theme.palette.primary.main
});

export const Label = styled(Typography)({
    fontSize: '12px',
    fontWeight: 400,
    lineHeight: '150%',
    color: 'rgba(0, 0, 0, 0.38)',
    marginTop: '8px',
});

export const FormWrapper = styled(MuiFormControl)({
    width: '100%',
    position: 'relative',
    padding: '8px 0',
    '& label': {
        display: 'block',
        fontSize: '14px',
        fontWeight: 500,
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.primary.main,
    },
    '& .MuiFormHelperText-root': {
        minHeight: 0,
    },
});

export const CheckBoxItems = styled(Box)({
    display: 'flex',
    gap: '8px',
});
