import styled from '@emotion/styled';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Title = styled(Typography)({
    fontWeight: 500,
    fontSize: '14px',
    lineHeight: '22px',
    padding: '8px 16px',
    color: theme.palette.athos.main
});

export const Container = styled(Box)({
    height: 'auto',
    margin: '16px',
    padding: '16px',
    display: 'flex',
    borderRadius: '8px',
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'center',
    backgroundColor: theme.palette.dev.custom05
});
