import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiCard from '@/components/ui/common/elements/surface/Card';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Card = styled(MuiCard,
    {
        shouldForwardProp: (prop) => prop !== 'isPinningEnabled' && prop !== 'hasUnpinningRuleApplied'
    }
)<
    {
        isPinningEnabled?: boolean
        hasUnpinningRuleApplied?: boolean

    }
>(
    (
        {
            isPinningEnabled,
            hasUnpinningRuleApplied
        }
    ) => (
        {
            flex: '1',
            padding: 0,
            width: '295px',
            display: 'flex',
            position: 'relative',
            flexDirection: 'column',
            ...(!isPinningEnabled ? {
                borderTop: `4px solid ${theme.palette.primary.contrastText}`
            }
                : hasUnpinningRuleApplied ? {
                    borderRadius: '4px',
                    border: `4px dashed ${theme.palette.deepPurple.light}`,
                    backgroundColor: theme.palette.deepPurple.accent1,
                    '&&& table td': {
                        backgroundColor: `${theme.palette.deepPurple.accent1} !important`,
                    }
                } : {
                    borderTop: `4px solid ${theme.palette.primary.dark}`
                }
            )
        }
    )
);

export const CardAction = styled(Box)({
    zIndex: 1,
    padding: 0,
    width: '100%',
    height: '28px',
    position: 'absolute',
    backgroundColor: 'transparent'
});

export const CardMediaBox = styled(Box)({
    width: '40%',
    display: 'flex',
    alignItems: 'center',
    minHeight: '120px',
    '.image-wrapper': {
        position: 'relative',
        display: 'inline-block',
    },
    '.badge-overlay': {
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'flex-end',
        padding: '8px',
        pointerEvents: 'none',
        svg: {
            padding: '0px 5px',
            minHeight: '20px',
            borderRadius: '4px',
            boxSizing: 'content-box',
            background: 'linear-gradient(135deg, #C37EFF 4.46%, #9655F6 95.54%)',
            path: {
                fill: theme.palette.primary.contrastText,
            },
        },
    },
    img: {
        height: '100px',
        maxWidth: '100px',
        minWidth: 'auto',
        margin: '0px auto',
        paddingRight: '8px',
    }
});

export const Wrapper = styled(Box)({
    width: '100%',
    padding: '8px',
    display: 'flex',
    alignItems: 'center',
});

export const Content = styled(Box)({
    width: '60%',
});

export const ProductTitle = styled(Typography)({
    fontSize: '14px',
    padding: '4px 0',
    fontWeight: '600',
    minHeight: '30px',
    overflow: 'hidden',
    lineHeight: '22px',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis'
});

export const ProductItem = styled(Typography)({
    padding: '0px',
    fontWeight: '400',
    fontSize: '12px',
    overflow: 'hidden',
    lineHeight: '20px',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    color: theme.palette.athos.custom02,
});
