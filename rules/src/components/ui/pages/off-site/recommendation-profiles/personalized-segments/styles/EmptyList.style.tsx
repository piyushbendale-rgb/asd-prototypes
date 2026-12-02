import theme from '@/components/theme';
import { styled } from '@mui/material';
import MuiBox from '@/components/ui/common/elements/layout/Box';

export const Box = styled(MuiBox)({
    textAlign: 'center',
    '& > :first-of-type': {
        fontSize: '16px',
        fontWeight: '600',
        lineHeight: '28px',
        color: theme.palette.athos.custom11,
        marginBottom: '8px',
    },
    '& > :not(:nth-of-type(1))': {
        width: '435px',
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '22px',
        textAlign: 'center',
        color: theme.palette.athos.custom11,
    },
    '& a': {
        display: 'inline-block',
    }
});
