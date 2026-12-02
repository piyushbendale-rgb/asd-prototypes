import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiButton from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Container = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'hasUnpinningRuleApplied'
    }
)<
    {
        hasUnpinningRuleApplied?: boolean

    }
>(
    (
        {
            hasUnpinningRuleApplied
        }
    ) => (
        {
            cursor: 'pointer',
            '& >  div': {
                width: '333px',
                marginBottom: '8px',
                background: hasUnpinningRuleApplied ? theme.palette.deepPurple.accent1 : alpha(theme.palette.info.main, 0.08),
                border: hasUnpinningRuleApplied ? `1px solid ${theme.palette.deepPurple.light}` : `1px solid ${theme.palette.athos.custom03}`,
            }
        }
    )
);

export const ProductPinButton = styled(MuiButton,
    {
        shouldForwardProp: (prop) => prop !== 'isPinned' && prop !== 'hasUnpinningRuleApplied'
    }
)<
    {
        isPinned?: boolean
        hasUnpinningRuleApplied?: boolean

    }
>(
    (
        {
            isPinned,
            hasUnpinningRuleApplied
        }
    ) => (
        {
            top: isPinned ? '0' : '4px',
            left: '4px',
            border: 'none',
            display: 'flex',
            fontSize: '14px',
            fontWeight: '500',
            borderRadius: isPinned ? '0 0 4px 4px' : '4px',
            padding: '8px',
            alignItems: 'center',
            position: 'absolute',
            justifyContent: 'center',
            background: isPinned
                ? hasUnpinningRuleApplied ?
                    '#D2DEEB' //color not available in pallete
                    : theme.palette.primary.dark
                : theme.palette.athos.custom08,
            color: isPinned
                ? hasUnpinningRuleApplied ?
                    'rgba(0, 0, 0, 0.57)'
                    : theme.palette.primary.contrastText
                : theme.palette.primary.dark,
            '&:hover': {
                background: isPinned
                    ? hasUnpinningRuleApplied ?
                        '#D2DEEB' //color not available in pallete
                        : theme.palette.primary.dark
                    : theme.palette.athos.custom08,
                color: isPinned
                    ? hasUnpinningRuleApplied ?
                        'rgba(0, 0, 0, 0.57)'
                        : theme.palette.primary.contrastText
                    : theme.palette.primary.dark,
            }
        }
    )
);

export const ProductLabel = styled(Typography)({
    height: '20px',
    float: 'right',
    marginTop: '8px',
    fontSize: '10px',
    fontWeight: '500',
    marginRight: '8px',
    lineHeight: '20px',
    padding: '0px 12px',
    color: theme.palette.black.dark,
    background: theme.palette.blueGrey.light5
});
