import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const StatusBox = styled(Box)({
    width: '100%',
    display: 'flex',
    height: '614px',
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'center',
    '& > svg': {
        width: '90px',
        height: '90px',
        color: theme.palette.dev.custom03,
    },
    '& > p:nth-of-type(1)': {
        marginTop: '18px',
        fontWeight: '700',
        color: theme.palette.greyColor.dark,
    },
    '& > p:nth-of-type(2)': {
        width: '272px',
        marginTop: '8px',
        fontWeight: '400',
        textAlign: 'center',
        marginBottom: '32px',
        color: theme.palette.greyColor.dark,
    }
});
