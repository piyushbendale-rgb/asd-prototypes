import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '100%',
    height: '95vh',
    overflow: 'hidden',
    padding: '10px 12px',
    position: 'relative',
    background: 'linear-gradient(180deg, #F8F9FF 0%, #D2DEEB 100%)' //TODO: not in pallete
});

export const ChartContainer = styled(Box)({
    display: 'flex',
    gap: '15px',
    justifyContent: 'space-between',
});

export const SiteSearchContainer = styled(Box)({
    width: '100%',
    borderRadius: '8px',
    marginBottom: '16px',
    background: theme.palette.primary.contrastText,
    '& > div:nth-of-type(2)': {
        gap: '40px',
        display: 'flex',
        padding: '16px',
        justifyContent: 'space-between',
        '& > div': {
            width: '50%',
        }
    }
});

export const Header = styled(Box)({
    display: 'flex',
    padding: '16px',
    gap: '15px',
    justifyContent: 'space-between',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '& > p': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '150%',
        color: theme.palette.primary.main,
    },
});
