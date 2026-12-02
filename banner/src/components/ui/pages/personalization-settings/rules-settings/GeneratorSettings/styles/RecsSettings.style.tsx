import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Content = styled(Box)({
    gap: '12px',
    display: 'flex',
    alignItems: 'flex-end',
    flexDirection: 'column'
});

export const Row = styled(Box)({
    gap: '12px',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
    '& label': {
        gap: '12px',
        display: 'flex',
        fontWeight: 400,
        fontSize: '12px',
        paddingBottom: '8px',
        alignItems: 'center',
        justifyContent: 'flex-start',
        color: theme.palette.athos.main,
        svg: {
            width: '16px',
            cursor: 'pointer'
        }
    },
    '& > div': {
        minWidth: '250px',
        maxWidth: '250px',
        input: {
            color: theme.palette.athos.main
        },
        '.MuiFormHelperText-root': {
            minHeight: '40px'
        }
    },
});

export const Header = styled(Typography)({
    maxWidth: '415px',
    '& p:nth-of-type(1)': {
        fontWeight: 600,
        color: theme.palette.athos.main
    },
    '& p:nth-of-type(2)': {
        fontWeight: 500,
        fontSize: '14px',
        color: theme.palette.athos.custom02
    }
});

export const Container = styled(Box)({
    gap: '8px',
    display: 'flex',
    padding: '16px 0',
    alignItems: 'flex-start',
    justifyContent: 'space-between'
});
