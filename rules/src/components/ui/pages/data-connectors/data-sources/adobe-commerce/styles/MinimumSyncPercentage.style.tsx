import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'locked'
    }
)<{
    locked: boolean;
}>(
    (
        {
            locked
        }
    ) => (
        {
            gap: '8px',
            width: '100%',
            height: 'auto',
            display: 'flex',
            borderRadius: '4px',
            flexDirection: 'row',
            alignItems: 'center',
            alignSelf: 'stretch',
            justifyContent: 'space-between',
            cursor: locked ? 'default' : 'pointer',
            background: `${theme.palette.primary.contrastText}`,
            '& .MuiFormControl-root': {
                width: '100%'
            },
            '& .MuiInputBase-root': {
                width: '100%',
                height: '38px',
                'fieldset': {
                    border: `1px solid ${theme.palette.black.light4}`
                },
                '& .MuiFormHelperText-root': {
                    minHeight: 'auto',
                    margin: '0'
                }
            },
            '&.Mui-disabled': {
                height: '26px',
            },
            'p': {
                fontSize: '12px',
                fontWeight: '400',
                color: theme.palette.athos.custom02
            }
        }
    )
);

export const Label = styled(Box)({
    width: '70%',
    display: 'flex',
    alignItems: 'center',
    position: 'relative'
});

export const Action = styled(Box)({
    right: 0,
    top: '3px',
    display: 'flex',
    alignItems: 'center',
    position: 'absolute',
    button: {
        margin: '0 !important'
    },
    'svg': {
        width: '16px',
        height: '16px',
    },
    'p': {
        marginLeft: '10px'
    },
    '& > :nth-of-type(1) svg': {
        color: theme.palette.primary.main
    },
    '& > :nth-of-type(2) svg': {
        color: theme.palette.dev.custom03
    },
});
