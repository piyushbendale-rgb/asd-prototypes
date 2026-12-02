import theme from '@/components/theme';
import { styled, alpha } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const FieldBox = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'disabled',
    }
)<
    {
        disabled?: boolean;
    }
>(
    (
        {
            disabled = false,
        }
    ) => (
        {
            width: '100%',
            height: 'auto',
            padding: '8px',
            display: 'flex',
            borderRadius: '4px',
            marginBottom: '8px',
            alignItems: 'center',
            justifyContent: 'space-between',
            border: `1px solid ${theme.palette.athos.custom08}`,

            '& .MuiAutocomplete-option': {
                marginBottom: '8px',
                justifyContent: 'space-between',
            },

            'svg': {
                height: '16px',
                width: '16px',
                color: theme.palette.athos.custom02,
            },

            'div': {
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
            },

            'p:nth-of-type(1)': {
                fontWeight: 500,
                fontSize: '14px',
                lineHeight: '20px',
                color: theme.palette.athos.custom02,
            },

            'p:nth-of-type(2)': {
                fontWeight: 400,
                fontSize: '12px',
                lineHeight: '20px',
                color: theme.palette.athos.custom02,
            },

            ...(disabled
                ? {
                    opacity: 0.6,
                    pointerEvents: 'none',
                    cursor: 'not-allowed',
                }
                : {
                    '&:hover': {
                        cursor: 'pointer',
                        background: alpha(theme.palette.info.main, 0.08),
                        border: `1px solid ${theme.palette.athos.custom03}`,
                    },
                }
            ),
        }
    )
);

