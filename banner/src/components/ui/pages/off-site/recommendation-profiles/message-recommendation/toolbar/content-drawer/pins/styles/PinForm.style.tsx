import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '100%',
    height: 'auto',
    display: 'flex',
    flexWrap: 'wrap',
    cursor: 'pointer',
    borderRadius: '4px',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    justifyContent: 'space-between',
    '& .MuiFormControl-root': {
        width: '100%'
    },
    '&& .MuiInputBase-root': {
        width: '100%',
        height: '30px',
        'input': {
            padding: '4px 65px 4px 10px',
            background: `${theme.palette.primary.contrastText}`
        },
        '& .MuiFormHelperText-root': {
            margin: '0',
            minHeight: 'auto'
        }
    },
    '&.Mui-disabled': {
        height: '26px',
    },
    'p': {
        fontSize: '10px',
        fontWeight: '400',
        margin: '4px 2px 0',
        color: theme.palette.athos.custom02
    }
});

export const Wrapper = styled(Box)({
    width: '236px',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    position: 'relative'
});

export const Label = styled(Box)({
    fontSize: '12px',
    fontWeight: '400',
    marginBottom: '4px',
    lineHeight: '18px',
    flexBasis: '100%',
    color: theme.palette.primary.main
});

export const Action = styled(Box)({
    top: 0,
    right: 0,
    display: 'flex',
    alignItems: 'center',
    position: 'absolute',
    button: {
        padding: '7px 4px',
        margin: '0 !important',

    },
    'svg': {
        width: '16px',
        height: '16px',
    },
    'p': {
        marginLeft: '10px'
    },
    '& > :nth-of-type(1) svg': {
        color: theme.palette.lightGreen.dark3
    },
    '& > :nth-of-type(2) svg': {
        color: theme.palette.dev.custom03
    },
});
