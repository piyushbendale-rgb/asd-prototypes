import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const Dialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ': not(.MuiDialog-paperFullScreen)': {
            margin: '10px',
            width: '896px',
            height: 'auto',
            maxWidth: '896px',
            overflowX: 'hidden',
            maxHeight: 'calc(100% - 10px)'
        }
    },
    '& .MuiDialogTitle-root': {
        width: '896px',
        display: 'flex',
        fontSize: '20px',
        fontWeight: '500',
        lineHeight: '32px',
        padding: '24px 32px',
        alignItems: 'flex-start',
        color: theme.palette.primary.main,
        borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    },
    '& .MuiDialogContent-root': {
        padding: '0px',

    }
});

export const SectionTitle = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    color: theme.palette.primary.main,
});

export const SectionSubtitle = styled(Typography)({
    fontSize: '13px',
    fontWeight: '400',
    whiteSpace: 'normal',
    color: theme.palette.athos.custom02,
});

export const Section = styled(Box)({
    display: 'flex',
    padding: '16px',
    flexDirection: 'column',
    justifyContent: 'space-between',
    '&& .MuiFormControlLabel-label': {
        fontSize: '14px',
        fontWeight: '600',
        color: theme.palette.black.light,
    },
});

export const Triggers = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'locked',
})<
    {
        locked?: boolean
    }
>(
    (
        {
            locked
        }
    ) => (
        {
            gap: '8px',
            display: 'flex',
            marginTop: '8px',
            alignItems: 'center',
            justifyContent: 'space-between',
            'div:nth-of-type(2)': {
                width: '100%',
                padding: '8px',
                display: 'flex',
                borderRadius: '4px',
                alignItems: 'center',
                justifyContent: 'space-between',
                p: {
                    textWrap: 'wrap',
                    fontSize: '14px',
                    maxWidth: '450px',
                    maxHeight: '100%',
                    lineBreak: 'anywhere',
                    color: theme.palette.text.primary,
                },
                svg: {
                    width: '16px',
                    height: '16px',
                    marginLeft: '10px',
                    cursor: locked ? 'not-allowed' : 'pointer',
                    opacity: locked ? 0.5 : 1,
                }
            },
            '& .MuiChip-root': {
                fontWeight: '700',
                padding: '4px 8px',
                borderRadius: '4px',
                color: theme.palette.primary.main,
                backgroundColor: theme.palette.athos.custom08,
                'span': {
                    paddingLeft: '0px',
                    paddingRight: '0px'
                }
            }
        }
    )
);

export const MainTrigger = styled(Box, {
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
            background: conflict ? theme.palette.red.light5 : active ? theme.palette.blueGrey.light5 : theme.palette.primary.contrastText,
            border: conflict ? `1px solid ${theme.palette.red.dark2}` : active ? `1px solid ${theme.palette.athos.custom03}` : `1px solid ${theme.palette.athos.custom08}`,
            p: {
                width: '75%',
                fontSize: '14px',
                maxWidth: '450px',
                maxHeight: '100%',
                whiteSpace: 'normal',
                color: active ? theme.palette.primary.main : theme.palette.text.primary,
            },
            svg: {
                width: '16px',
                height: '16px',
                marginLeft: '10px',
                cursor: locked ? 'not-allowed' : 'pointer',
                opacity: locked ? 0.5 : 1,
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
