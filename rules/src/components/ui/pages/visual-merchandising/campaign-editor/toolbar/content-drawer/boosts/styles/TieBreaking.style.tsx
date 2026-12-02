import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    gap: '8px',
    width: '100%',
    padding: '8px',
    display: 'block',
    borderRadius: '4px',
    alignItems: 'center',
    backgroundColor: theme.palette.dev.custom05,
    svg: {
        width: '16px',
        fill: theme.palette.athos.custom02
    },
    p: {
        fontWeight: 400,
        fontSize: '12px',
        lineHeight: '20px',
        color: theme.palette.athos.custom02,
    }
});

export const SortContainer = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    p: {
        width: '46%',
        height: '32px',
        fontWeight: 400,
        display: 'flex',
        fontSize: '12px',
        lineHeight: '20px',
        padding: '8px 12px',
        borderRadius: '4px',
        alignItems: 'center',
        justifyContent: 'center',
        color: theme.palette.athos.custom02,
        border: '1px solid rgba(0, 0, 0, 0.18)',
        '&:nth-of-type(2)': {
            svg: {
                fill: theme.palette.athos.custom02
            }
        }
    }
});

export const InfoContainer = styled(Box)({
    width: '100%',
    display: 'flex',
    marginBottom: '8px',
    alignItems: 'center',
    justifyContent: 'space-between',
    '& > div': {
        gap: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    }
});
