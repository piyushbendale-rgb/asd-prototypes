import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Container = styled(Box)({
    gap: '8px',
    display: 'flex',
    margin: '0px 24px',
    borderRadius: '8px',
    alignSelf: 'stretch',
    flexDirection: 'column',
    alignItems: 'flex-start',
    border: '1px solid ' + theme.palette.athos.custom08,
});

export const Title = styled(Typography)({
    fontWeight: 600,
    fontSize: '16px',
    padding: '8px 0px',
    lineHeight: '24px',
    margin: '13px 24px',
    fontStyle: 'normal',
    color: theme.palette.text.primary,
});

export const TableHeader = styled(Typography)({
    fontWeight: 600,
    fontSize: '16px',
    margin: '16px 24px',
    fontStyle: 'normal',
    color: theme.palette.primary.main,
});
