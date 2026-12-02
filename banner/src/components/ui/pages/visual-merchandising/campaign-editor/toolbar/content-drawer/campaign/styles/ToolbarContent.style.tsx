import styled from '@emotion/styled';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const CampaignTitle = styled(Typography)({
    fontSize: '16px',
    fontWeight: '700',
    marginBottom: '8px',
    color: theme.palette.greyColor.dark
});

export const CampaignTitleSection = styled(Box)({
    '& .MuiTypography-body1': {
        fontSize: '16px',
        fontWeight: '700',
        marginBottom: '8px',
        color: theme.palette.greyColor.dark
    }
});

export const Section = styled(Box)({
    display: 'flex',
    padding: '16px',
    justifyContent: 'space-between',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '& .MuiSwitch-root': {
        marginRight: '24px'
    },
    '&& .MuiFormControlLabel-label': {
        fontSize: '14px',
        fontWeight: '600',
        color: theme.palette.black.light,
    },
    svg: {
        width: '16px',
        height: '16px',
        cursor: 'pointer',
        color: theme.palette.primary.main
    },
});

export const SectionTitle = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '150%',
    color: theme.palette.primary.main
});

export const SectionContainer = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    paddingBottom: '8px',
    justifyContent: 'space-between',
});

export const Context = styled(Box)({
    marginTop: '12px',
    'div': {
        padding: '8px',
        display: 'flex',
        alignItems: 'center',
        'p:nth-of-type(1)': {
            fontSize: '12px',
            fontWeight: '400',
            marginRight: '3px',
            color: theme.palette.primary.main,
        },
        'p:nth-of-type(2)': {
            maxWidth: '420px',
            fontSize: '12px',
            fontWeight: '400',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            color: theme.palette.athos.custom02
        }
    }
});

export const SectionSubtitle = styled(Typography)({
    margin: '0',
    fontSize: '14px',
    marginTop: '12px',
    color: theme.palette.greyColor.dark2
});

export const Actions = styled(Box)({
    display: 'flex',
    padding: '16px',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    svg: {
        width: '20px',
        height: '20px'
    },
    button: {
        fontSize: '14px',
        padding: '0 12px',
        fontWeight: '400',
        color: theme.palette.athos.custom03
    },
    'button:nth-of-type(2)': {
        color: theme.palette.dev.custom03
    }
});

export const Status = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'active',
})<{
    active?: boolean;
}>(({ active }) => ({
    display: 'flex',
    padding: '16px',
    flexDirection: 'column',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '& .MuiChip-root': {
        height: '18px',
        borderRadius: '4px',
        color: theme.palette.primary.main,
        backgroundColor: active ? theme.palette.cyan.accent4 : theme.palette.greyColor.light2,
    },
    p: {
        fontSize: '12px',
        fontWeight: '400',
        whiteSpace: 'normal',
        color: theme.palette.athos.custom02,
    },
    'div > p': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '150%',
        paddingBottom: '0',
        color: theme.palette.primary.main
    },
    div: {
        display: 'flex',
        alignItems: 'center',
    },
}));

export const CopyCampaignMessage = styled(Typography)({
    fontSize: '14px',
    fontWeight: 400,
    lineHeight: '20px',
    marginBottom: '10px',
    color: theme.palette.accent1.main
});

export const Dialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ':not(.MuiDialog-paperFullScreen)': {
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
