import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const ProviderContainer = styled(Box)({
    gap: '16px',
    display: 'flex',
    flexWrap: 'wrap',
    marginBlock: '16px',
    alignItems: 'center',
    justifyContent: 'flex-start'
});

export const ProviderCard = styled(Box)<
    {
        selected: boolean;
    }
>(
    (
        {
            selected
        }
    ) => (
        {
            gap: '10px',
            width: '49%',
            height: '68px',
            display: 'flex',
            padding: '16px',
            fontSize: '14px',
            cursor: 'pointer',
            fontWeight: '500',
            borderRadius: '4px',
            alignItems: 'center',
            justifyContent: 'flex-start',
            backgroundColor: selected ? alpha(theme.palette.info.main, 0.08) : 'none',
            color: selected ? theme.palette.athos.custom03 : theme.palette.athos.custom02,
            border: `1px solid ${selected ? theme.palette.athos.custom03 : theme.palette.athos.custom07}`,
            '&:hover': {
                color: theme.palette.athos.custom03,
                backgroundColor: 'rgba(33, 150, 243, 0.08)',
                border: `1px solid ${theme.palette.athos.custom03}`
            }
        }
    )
);
