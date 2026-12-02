import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const Card = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'checked'
    }
)<
    {
        checked?: boolean
    }
>(
    (
        {
            checked
        }
    ) => (
        {
            width: '100%',
            maxWidth: '90%',
            borderRadius: '4px',
            border: checked ? '1px solid rgba(33, 150, 243, 0.50)' : `1px solid ${theme.palette.athos.custom07}`,
            background: checked ? 'rgba(33, 150, 243, 0.04)' : theme.palette.primary.contrastText,
            padding: '8px 0',
            marginBottom: '16px',
            '& .MuiFormControl-root': {
                marginTop: '4px',
                padding: '0 16px',
            },
            '& .MuiInputBase-root': {
                background: theme.palette.primary.contrastText,
            }
        }
    )
);

export const SectionRow = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    padding: '0 8px',
    'p:first-of-type': {
        fontSize: '16px',
        fontWeight: 500,
        lineHeight: '24px',
        color: theme.palette.athos.main,
    },
    '& .MuiCheckbox-root': {
        padding: '0',
        width: '18px',
        height: '18px',
        marginRight: '8px',
    },
});

export const SectionContent = styled(Box)({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    width: '100%',
    padding: '0 16px',
    'p:first-of-type': {
        fontSize: '14px',
        fontWeight: 400,
        lineHeight: '22px',
        color: theme.palette.athos.custom02,
    },
    'p:nth-of-type(2)': {
        marginTop: '8px',
        fontSize: '12px',
        fontWeight: 400,
        lineHeight: '18px',
        color: theme.palette.primary.main,
    },
    span: {
        color: theme.palette.red.dark2
    }
});

export const DividerLine = styled(Box)({
    height: '1px',
    width: '100%',
    margin: '8px 0',
    background: theme.palette.athos.custom08,
});

export const Note = styled(Box)({
    padding: '12px 16px',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
    background: '#FFF3E0', // TODO: Color not available in palette
    marginInline: '16px',
    '&&& p': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '22px',
        whiteSpace: 'normal',
        color: theme.palette.black.dark5,
        margin: 0
    }
});
