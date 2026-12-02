import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const ProfileHeader = styled(Box)({
    display: 'flex',
    alignItems: 'baseline'
});

export const Title = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    flexShrink: 0,
    color: theme.palette.primary.main
});

export const PlacementAndType = styled(Typography)<
    {
        disabled: boolean
    }
>(
    (
        {
            disabled
        }
    ) => (
        {
            fontSize: '14px',
            fontWeight: '500',
            whiteSpace: 'normal',
            wordBreak: 'break-word',
            overflowWrap: 'break-word',
            cursor: disabled ? 'default' : 'pointer',
            color: disabled ? theme.palette.primary.main : theme.palette.athos.custom03,
            '&:hover': {
                textDecoration: disabled ? 'none' : 'underline'
            }
        }
    )
);
