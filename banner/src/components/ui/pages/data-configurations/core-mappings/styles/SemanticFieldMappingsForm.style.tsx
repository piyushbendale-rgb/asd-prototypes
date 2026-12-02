import theme from '@/components/theme';
import { styled } from '@mui/material';
import MuiBox from '@/components/ui/common/elements/layout/Box';

export const TabContentBox = styled(MuiBox)({
    width: '100%',
    display: 'flex',
    flexWrap: 'wrap',
    padding: '16px 24px 5px',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    '& > :first-of-type': {
        padding: '0 10px 12px 0',
        '& > :first-of-type': {
            width: '100%',
            fontSize: '16px',
            fontWeight: '500',
            lineHeight: '28px',
            color: theme.palette.primary.main,
        },
        '& > :nth-of-type(2)': {
            width: '100%',
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '22px',
            color: theme.palette.athos.custom02
        }
    },
});
