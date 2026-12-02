import theme from '@/components/theme';
import { Box, styled } from '@mui/material';

export const Container = styled(Box)({
    img: {
        margin: '24px 0px'
    },
    form: {
        width: '100%',
        minWidth: '720px',
        maxWidth: '720px',
        minHeight: '348px',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        flexDirection: 'column',
        borderRadius: '4px',
        background: theme.palette.primary.contrastText,
        border: '1px solid  ' + theme.palette.athos.custom07,
        padding: '32px',
        ' > div': {
            width: '100%',
            height: '100%',
        }
    }
});
