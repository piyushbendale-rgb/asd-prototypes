import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiTab from '@/components/ui/common/elements/navigation/Tabs/Tab';

export const Header = styled(Box)({
    '& p:nth-of-type(1)': {
        flexGrow: 1,
        fontWeight: 700,
        fontSize: '16px',
        lineHeight: '28px',
        color: theme.palette.primary.main,
    },
    '& p:nth-of-type(2)': {
        fontWeight: 600,
        fontSize: '14px',
        lineHeight: '22px',
        color: theme.palette.greyColor.dark2,
    }
});

export const TabContainer = styled(Box)({
    margin: '10px 0',
    borderBottom: `2px solid ${theme.palette.greyColor.light2}`,
});

export const Tab = styled(MuiTab)({
    '&.Mui-selected': {
        backgroundColor: `${theme.palette.primary.contrastText} !important`
    },
});
