import styled from '@emotion/styled';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const SectionHeader = styled(Typography)({
    fontWeight: 500,
    fontSize: '14px',
    lineHeight: '22px',
    padding: '8px 16px',
    color: theme.palette.athos.main,
    backgroundColor: theme.palette.dev.custom05,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`
});

export const Container = styled(Box)({
    maxHeight: 'calc(100vh - 185px)',
    overflowY: 'auto',
    marginBottom: '67px'
});

export const LoadDataButton = styled(Button)({
    width: 'auto',
    fontWeight: 500,
    display: 'flex',
    fontSize: '14px',
    lineHeight: '22px',
    padding: '6px 36px',
    margin: '20px auto',
    borderRadius: '100px',
    backgroundColor: theme.palette.athos.main,
    color: theme.palette.primary.contrastText,
    '&:hover': {
        backgroundColor: theme.palette.athos.custom03
    },
});
