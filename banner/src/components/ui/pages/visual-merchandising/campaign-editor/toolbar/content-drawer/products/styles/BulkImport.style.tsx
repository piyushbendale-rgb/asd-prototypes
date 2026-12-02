import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const ButtonContainer = styled(Box)({
    display: 'flex',
    margin: '10px 0',
    alignItems: 'center',
    justifyContent: 'space-between',
});

export const ProductBanner = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'error'
    }
)<
    {
        error?: boolean

    }
>(
    (
        {
            error
        }
    ) => (
        {
            marginTop: '10px',
            padding: '12px 22px',
            background: theme.palette.dev.custom05,
            p: {
                fontSize: '12px',
                fontWeight: '400',
                lineHeight: '150%',
                whiteSpace: 'break-spaces',
                color: error ? theme.palette.red.dark2 : theme.palette.athos.custom02
            }
        })
);
