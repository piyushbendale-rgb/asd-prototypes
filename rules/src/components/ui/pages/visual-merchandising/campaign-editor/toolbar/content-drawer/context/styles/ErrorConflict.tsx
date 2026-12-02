import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const ConflictBox = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'active' && prop !== 'locked',
})<
    {
        active?: boolean
        locked?: boolean
        conflict?: boolean
    }
>(
    (
        {
            active,
            theme,
            locked,
            conflict
        }
    ) => (
        {
            gap: '8px',
            padding: '8px',
            display: 'flex',
            marginTop: '8px',
            cursor: 'pointer',
            marginBottom: '8px',
            borderRadius: '4px',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            background: active
                ? alpha(theme.palette.red.dark2, 0.08)
                : conflict
                    ? alpha(theme.palette.red.dark2, 0.04)
                    : 'transparent',
            border: conflict ? `1px solid ${theme.palette.red.dark2}` : active ? `1px solid ${theme.palette.athos.custom03}` : `1px solid ${theme.palette.athos.custom08}`,
            '&&&&& p': {
                width: '100%',
                fontSize: '12px',
                maxHeight: '100%',
                whiteSpace: 'normal',
                maxWidth: 'max-content',
                color: active ? theme.palette.athos.main : theme.palette.athos.custom02,
            },
            svg: {
                width: '16px',
                height: '16px',
                marginLeft: '10px',
                opacity: locked ? 0.5 : 1,
                cursor: locked ? 'not-allowed' : 'pointer',
            },
            'div': {
                'p:nth-of-type(0)': {
                    color: '#333'
                },
                'p:nth-of-type(1)': {
                    color: '#666'
                }
            }
        }
    )
);

export const Wrapper = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    '& div:nth-of-type(1)': {
        width: 'calc(100% - 70px)',
        '& p:nth-of-type(1)': {
            color: 'rgba(0, 0, 0, 0.38) !important'
        },
        '& p:nth-of-type(2)': {
            span: {
                div: {
                    display: 'inline'
                }
            }
        }
    }
});

export const IconContainer = styled(Box)({
    gap: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '70px !important',
});

