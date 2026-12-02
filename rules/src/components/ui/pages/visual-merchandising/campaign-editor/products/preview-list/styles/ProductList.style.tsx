import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Container = styled(Box)({
    width: '100%',
    display: 'flex',
    padding: '20px',
    overflow: 'scroll',
    position: 'relative',
    flexDirection: 'column',
    background: theme.palette.greyColor.light5
});

export const ProductLabel = styled(Typography)({
    height: '20px',
    float: 'right',
    marginTop: '8px',
    fontSize: '10px',
    fontWeight: '500',
    marginRight: '8px',
    lineHeight: '20px',
    padding: '0px 12px',
    color: theme.palette.black.dark,
    background: theme.palette.blueGrey.light5
});

export const ProductPinButton = styled(Button)({
    top: '0',
    border: 'none',
    fontSize: '14px',
    fontWeight: '500',
    position: 'absolute',
    color: theme.palette.primary.contrastText,
    background: theme.palette.secondary.main,
    '&:hover': {
        background: theme.palette.secondary.main
    }
});

export const ProductRemoveButton = styled(Button)({
    top: '0',
    right: '0',
    border: 'none',
    fontSize: '14px',
    fontWeight: '500',
    background: 'none',
    position: 'absolute',
    color: theme.palette.secondary.main,
    '&:hover': {
        color: theme.palette.secondary.main
    }
});
