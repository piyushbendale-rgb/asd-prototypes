import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const TabContent = styled(Box)({
    display: 'flex',
    minHeight: '79px',
    padding: '16px 24px 5px',
    justifyContent: 'space-between'
});

export const TitleSubtitleWrapper = styled(Box)({
    padding: '0 15px 0 0',
    '& > p:nth-of-type(1)': {
        width: '100%',
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        marginBottom: '4px',
        color: theme.palette.primary.main,
    },
    '& > p:nth-of-type(2)': {
        width: '100%',
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.athos.custom02
    }
});

export const Container = styled(Box)({
    padding: '16px 24px',
    display: 'flex',
    flexDirection: 'column',
    rowGap: '8px'
});
