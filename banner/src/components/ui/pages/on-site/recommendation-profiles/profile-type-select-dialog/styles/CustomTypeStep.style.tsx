import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const CustomTypeContainer = styled(Box)({
    gap: '16px',
    display: 'flex',
    flexWrap: 'wrap',
    marginBlock: '16px',
    alignItems: 'center',
    justifyContent: 'space-between'
});

export const CustomTypeCard = styled(Box)<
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
            padding: '16px',
            fontSize: '16px',
            cursor: 'pointer',
            fontWeight: '500',
            textAlign: 'left',
            minHeight: '100px',
            borderRadius: '4px',
            backgroundColor: selected ? alpha(theme.palette.info.main, 0.08) : 'none',
            color: selected ? theme.palette.athos.custom03 : theme.palette.athos.custom02,
            border: `1px solid ${selected ? theme.palette.athos.custom03 : theme.palette.athos.custom07}`,
            '&:hover': {
                color: theme.palette.athos.custom03,
                backgroundColor: 'rgba(33, 150, 243, 0.08)',
                border: `1px solid ${theme.palette.athos.custom03}`
            },
            '& > p': {
                fontSize: '14px',
                marginTop: '6px',
                fontWeight: '400'
            }
        }
    )
);

export const StepTitle = styled(Typography)({
    fontWeight: 600,
    display: 'flex',
    gap: '4px',
    color: theme.palette.athos.custom02,
    alignItems: 'center',
    svg: {
        width: '20px',
        height: '20px',
        fill: theme.palette.primary.main,
        display: 'flex',
        alignItems: 'center'
    }
});
