import styled from '@emotion/styled';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    gap: '12px',
    width: '100%',
    display: 'flex',
    margin: '8px auto',
    maxWidth: '1980px',
    borderRadius: '4px',
    padding: '12px 22px',
    alignItems: 'flex-start',
    background: theme.palette.orange.light5,
    '> div': {
        fontSize: '12px',
        fontWeight: '500',
        lineHeight: '20px',
        color: theme.palette.red.darkContrastText,
        '& a': {
            textDecoration: 'underline',
            color: theme.palette.primary.main,
            '& > div': {
                display: 'inline'
            }
        }
    }
});

export const Title = styled(Box)({
    fontSize: '14px',
    fontWeight: '700',
    lineHeight: '20px',
    color: theme.palette.text.primary
});
