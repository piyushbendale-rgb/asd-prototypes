import theme from '@/components/theme';
import { styled } from '@mui/material';
import MuiBox from '@/components/ui/common/elements/layout/Box';

export const Container = styled(MuiBox)({
    width: '100%',
    display: 'flex',
    height: '603px',
    padding: '24px',
    flexShrink: '0',
    flexDirection: 'column',
    alignItems: 'flex-start',
    '@media (max-height: 940px)': {
        height: '450px',
        padding: '10px 24px'
    },
    '@media (max-height: 840px)': {
        height: '330px',
        padding: '5px 24px'
    }
});

export const Box = styled(MuiBox)({
    gap: '16px',
    flex: '1 0 0',
    display: 'flex',
    alignItems: 'center',
    alignSelf: 'stretch',
    textAlign: 'center',
    flexDirection: 'column',
    justifyContent: 'center',
    background: theme.palette.dev.custom05,
    '& > svg:nth-of-type(1)': {
        fill: theme.palette.greyColor.light,
    }
});
