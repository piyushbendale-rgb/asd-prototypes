import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '100%',
    display: 'flex',
    padding: '12px 16px',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.palette.athos.custom04,
    '& > :first-of-type': {
        lineHeight: '20px',
        '& > span:nth-of-type(1)': {
            fontWeight: 600,
            fontSize: '14px',
            lineHeight: '20px',
            marginRight: '5px',
            color: theme.palette.greyColor.dark2,
        },
        '& > span:nth-of-type(2)': {
            fontWeight: 400,
            fontSize: '14px',
            lineHeight: '20px',
            
            color: theme.palette.greyColor.dark2,
        }
    }
});
