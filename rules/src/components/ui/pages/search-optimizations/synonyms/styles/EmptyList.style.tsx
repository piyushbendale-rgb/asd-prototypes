import theme from '@/components/theme';
import { styled } from '@mui/material';
import MuiBox from '@/components/ui/common/elements/layout/Box';

export const BoxContainer = styled(MuiBox)({
    '& > .MuiGrid-container': {
        '& > :first-of-type': {
            height: '450px',
            '@media (max-height: 850px)': {
                height: '350px'
            }
        }
    }
});

export const Box = styled(MuiBox)({
    textAlign: 'center',
    '& > :first-of-type': {
        fontSize: '16px',
        fontWeight: '600',
        lineHeight: '28px',
        color: theme.palette.athos.custom11,
    },
    '& > :nth-of-type(2)': {
        width: '435px',
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '22px',
        textAlign: 'center',
        color: theme.palette.athos.custom11,
    }
});
