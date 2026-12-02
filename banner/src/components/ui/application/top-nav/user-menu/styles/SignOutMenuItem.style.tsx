import theme from '@/components/theme';
import { styled } from '@mui/material';
import CommonMenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItems';

export const MenuItem = styled(CommonMenuItem,
    {
        shouldForwardProp: (prop) => prop !== 'error',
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
            gap: '16px',
            display: 'flex',
            alignItems: 'center',
            borderBottom: `1px solid ${theme.palette.athos.custom08}`,
            '&&': {
                padding: '8px 16px',
                minHeight: 'max-content',
            },
            'svg': {
                width: '24px',
                height: '24px',
                marginRight: '0px',
                color: error ? theme.palette.dev.custom03 : theme.palette.deepOrange.dark4,
            },
            '& p:nth-of-type(1)': {
                fontWeight: 500,
                fontSize: '14px',
                lineHeight: '21px',
                padding: '6px 0px',
                color: theme.palette.athos.custom02
            },
        }
    )
);
