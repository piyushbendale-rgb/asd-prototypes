import theme from '@/components/theme';
import { styled } from '@mui/material';
import MuiBox from '@/components/ui/common/elements/layout/Box';

export const Box = styled(MuiBox)({
    padding: '24px 32px 0 32px',
    '& > :first-of-type': {
        width: '100%',
        fontSize: '16px',
        fontWeight: '500',
        lineHeight: '28px',
        paddingBottom: '8px',
        color: theme.palette.primary.main,
    },
    '& > p': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '24px',
        color: theme.palette.athos.custom02,
        '& > span': {
            fontSize: '14px',
            color: theme.palette.primary.main
        }
    }
});
