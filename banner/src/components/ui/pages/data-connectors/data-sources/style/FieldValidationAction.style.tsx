import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const FeedActionContainer = styled(Box)({
    display: 'flex',
    gap: '10px',
    flexDirection: 'column',
    paddingBottom: '28px',
    '> div:first-of-type': {
        display: 'flex',
        gap: '10px',
        padding: '0px 24px',
        alignItems: 'center',
    },
    '> div:last-of-type': {
        display: 'flex',
        gap: '10px',
        padding: '0 24px',
        'div': {
            borderRadius: '4px',
            padding: '9.5px 8px 8px 16px',
            cursor: 'pointer',
            border: `1px solid ${theme.palette.athos.custom08}`,
            'p:first-of-type': {
                color: theme.palette.primary.main,
                fontSize: '14px',
                fontStyle: 'normal',
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                svg: {
                    color: theme.palette.deepOrange.dark4
                }
            },

            'p:last-of-type': {
                color: theme.palette.athos.custom02,
                fontSize: '12px',
                fontStyle: 'normal',
                fontWeight: 400,
                lineHeight: '20px'
            }
        }
    },
    'button': {
        textDecoration: 'underline',
        color: theme.palette.athos.custom03
    }
});
