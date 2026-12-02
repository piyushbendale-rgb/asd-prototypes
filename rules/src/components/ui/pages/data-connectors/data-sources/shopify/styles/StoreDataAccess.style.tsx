import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const Section = styled(Box)({
    borderRadius: '4px',
    marginBottom: '16px',
    border: `1px solid ${theme.palette.athos.custom07}`
});

export const SubSection = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'shadow' && prop !== 'checked',
}
)<
    {
        shadow?: boolean,
        checked?: boolean
    }
>((
    {
        shadow = false,
        checked = false
    }
) => (
    {
        margin: '10px 20px',
        '& .MuiFormHelperText-root': {
            minHeight: 'auto'
        },
        ...(shadow ? (checked
            ? {
                borderRadius: '4px',
                background: 'rgba(33, 150, 243, 0.08)',
                border: `1px solid ${theme.palette.athos.custom03}`
            }
            : {
                borderRadius: '4px',
                background: theme.palette.primary.contrastText,
                border: `1px solid ${theme.palette.athos.custom07}`
            })
            : {}
        )
    }
));

export const TitleBox = styled(Box)({
    gap: '10px',
    display: 'flex',
    alignItems: 'center',
    alignSelf: 'stretch'
});

export const ExternalConnectorLabelBox = styled(Box)({
    gap: '80px',
    padding: '12px',
    display: 'flex',
    alignItems: 'center',
    alignSelf: 'stretch',
    background: theme.palette.dev.custom05
});

export const Title = styled(Typography)({
    flexGrow: 1,
    fontSize: '16px',
    fontWeight: '500',
    lineHeight: '28px',
    color: theme.palette.athos.main
});

export const SubTitle = styled(Typography)({
    fontSize: '14px',
    maxWidth: '864px',
    fontWeight: '400',
    lineHeight: '22px',
    color: theme.palette.athos.custom02
});

export const ExternalConnectorLabel = styled(Typography)({
    gap: '10px',
    display: 'flex',
    fontSize: '14px',
    fontWeight: '400',
    lineHeight: '21px',
    alignItems: 'center',
    color: theme.palette.athos.main
});

export const Note = styled(Box)({
    width: '100%',
    fontSize: '14px',
    fontWeight: '400',
    lineHeight: '16px',
    borderRadius: '4px',
    padding: '10px 13px',
    background: alpha(theme.palette.orange.dark3, 0.08)
});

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
        padding: '0px'
    }
});
