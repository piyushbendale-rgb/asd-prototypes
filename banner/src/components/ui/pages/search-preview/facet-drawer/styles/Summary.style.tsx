import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Chip from '@/components/ui/common/elements/data-display/Chip';

export const ChipBox = styled(Box)({
    gap: 5,
    display: 'flex',
    flexWrap: 'wrap',
    marginBottom: '15px',
});

export const ChipItem = styled(Chip)({
    '&& > svg': {
        width: '14px',
        height: '14px',
        color: theme.palette.athos.custom05,
        '&:hover, &:focus': {
            opacity: 0.7,
            color: theme.palette.athos.custom05
        }
    },
    color: theme.palette.athos.custom05,
    background: theme.palette.blueGrey.light5,
});
