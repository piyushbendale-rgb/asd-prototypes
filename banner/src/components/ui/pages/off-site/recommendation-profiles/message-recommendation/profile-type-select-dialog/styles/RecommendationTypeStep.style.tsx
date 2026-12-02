import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const RecommendationTypeContainer = styled(Box)({
    gap: '16px',
    display: 'flex',
    flexWrap: 'wrap',
    marginBlock: '16px',
    alignItems: 'center',
    justifyContent: 'flex-start'
});

export const RecommendationTypeCard = styled(Box)<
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
            width: '32%',
            minHeight: '133px',
            height: 'stretch',
            padding: '16px',
            fontSize: '16px',
            cursor: 'pointer',
            fontWeight: '600',
            borderRadius: '4px',
            textAlign: 'left',
            backgroundColor: selected ? alpha(theme.palette.info.main, 0.08) : 'none',
            color: selected ? theme.palette.athos.custom03 : theme.palette.athos.custom02,
            border: `1px solid ${selected ? theme.palette.athos.custom03 : theme.palette.athos.custom07}`,
            '&:hover': {
                color: theme.palette.athos.custom03,
                backgroundColor: 'rgba(33, 150, 243, 0.08)',
                border: `1px solid ${theme.palette.athos.custom03}`
            },
            '& > p': {
                fontWeight: 400,
                fontSize: '14px',
                marginTop: '12px',
            }
        }
    )
);
