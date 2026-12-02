import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiGrid from '@/components/ui/common/elements/layout/Grid';
import Chip from '@/components/ui/common/elements/data-display/Chip';
import Typography from '@/components/ui/common/elements/layout/Typography';

type ChipType = 'active' | 'pending' | 'analyst' | 'user&billing';

export const Grid = styled(MuiGrid)({
    width: '100%',
    margin: 0,
    '& > :first-of-type': {
        width: '100%',
        padding: '0 22px',
        '.MuiTableContainer-root': {
            maxHeight: 'calc(100vh - 362px)'
        }
    }
});

export const Container = styled(Box)({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'start'
});

export const Title = styled(Typography)({
    fontSize: '12px',
    fontWeight: 400,
    lineHeight: '18px',
    color: theme.palette.primary.main
});

export const Text = styled(Typography)({
    fontSize: '11px',
    fontWeight: 400,
    lineHeight: '13.2px',
    color: theme.palette.athos.custom02
});

export const ChipBox = styled(Box)({
    display: 'flex',
    flexWrap: 'wrap',
    gap: '4px'
});


export const ChipItem = styled(Chip,
    {
        shouldForwardProp: (prop) => prop !== 'chipType',
    }
)<
    {
        chipType?: ChipType;
    }
>(
    (
        {
            chipType
        }
    ) => (
        {
            background:
                chipType === 'active'
                    ? '#1C71BF'
                    : '#E2ECF8',

            color:
                chipType === 'active'
                    ? '#FFF'
                    : '#283E57',

            padding: '0 4px',
            fontSize: '12px',
            fontWeight: 400,
            lineHeight: '18px',
            height: '18px',
            borderRadius: '4px',
        }
    )
);

