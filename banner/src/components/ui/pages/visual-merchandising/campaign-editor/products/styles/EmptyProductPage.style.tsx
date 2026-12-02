import theme from '@/components/theme';
import { styled } from '@mui/material';
import MuiBox from '@/components/ui/common/elements/layout/Box';

export const Container = styled(MuiBox)(
    {
        gap: '10px',
        display: 'flex',
        alignItems: 'center',
        margin: '126px 0 0 0',
        flexDirection: 'column',
        justifyContent: 'center',
        svg: {
            width: '50px',
            height: '50px',
            fill: theme.palette.athos.custom03
        }
    }
);

export const Box = styled(MuiBox)(
    {
        textAlign: 'center',
        '& > :first-of-type': {
            fontSize: '16px',
            fontWeight: '600',
            lineHeight: '28px',
            color: theme.palette.primary.main,
        },
        '& > :nth-of-type(2)': {
            width: '381px',
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '22px',
            textAlign: 'center',
            color: theme.palette.athos.custom02,
        }
    }
);
