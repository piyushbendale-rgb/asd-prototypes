import theme from '@/components/theme';
import { styled } from '@mui/material';
import MuiLink from '@/components/ui/common/link/Index';

export const Link = styled(MuiLink,
    {
        shouldForwardProp: (prop) => prop !== 'isActive'
    }
)<
    {
        isActive?: boolean

    }
>(
    (
        {
            isActive
        }
    ) => (
        {
            backgroundColor: isActive ? theme.palette.accent1.main : '',
            '&&&:hover': {
                backgroundColor: isActive ? theme.palette.accent1.main : ''
            }
        }
    )
);
