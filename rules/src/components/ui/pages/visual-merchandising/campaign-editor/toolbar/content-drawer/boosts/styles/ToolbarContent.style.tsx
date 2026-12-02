import styled from '@emotion/styled';
import theme from '@/components/theme';
import { alpha, Divider as MuiDivider } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';

export const Divider = styled(MuiDivider)({
    borderColor: theme.palette.athos.custom08
});

export const SectionHeader = styled(Box)({
    width: '100%',
    display: 'flex',
    paddingBottom: '8px',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    'button': {
        color: theme.palette.dev.custom03,
        'svg': {
            color: ' inherit'
        }
    },
});

export const Boosts = styled(Box)({
    gap: '8px',
    zIndex: '1',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: theme.palette.primary.contrastText,
    '> div': {
        display: 'flex',
        flexWrap: 'wrap',
        borderRadius: '4px',
        alignItems: 'center',
        padding: '10px 0px 10px 8px',
        justifyContent: 'space-between',
        background: theme.palette.primary.contrastText,
        border: '1px solid ' + theme.palette.greyColor.light2,
        '& > div:nth-of-type(1)': {
            width: ' 100%',
        },
        '& p': {
            fontSize: '14px',
            fontWeight: '600',
            color: theme.palette.greyColor.dark2,
        }
    }
});

export const SectionContent = styled(Box)({
    gap: '8px',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'space-between',
    '&& .MuiFormControlLabel-label': {
        fontSize: '14px',
        fontWeight: '600',
        color: theme.palette.black.light,
    },
    button: {
        paddingLeft: '16px',
        paddingRight: '16px'
    }
});

export const Section = styled(Box)({
    width: '100%',
    display: 'flex',
    padding: '16px',
    alignItems: 'baseline',
    flexDirection: 'column',
    justifyContent: 'space-between',
    svg: {
        width: '16px',
        height: '16px',
    },
});

export const SectionTitle = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    color: theme.palette.primary.main
});

export const SectionSubtitle = styled(Typography)({
    fontSize: '13px',
    fontWeight: '400',
    whiteSpace: 'normal',
    color: theme.palette.athos.custom02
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

export const Reset = styled(Box)({
    width: '100%',
    padding: '0 16px',
    textAlign: 'right'
});

export const Container = styled(Box)({
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    padding: ' 16px 16px 0 16px'
});

export const NoteBox = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'isError',
    }
)<
    {
        isError?: boolean
    }
>(
    (
        {
            isError
        }
    ) => (
        {
            gap: '8px',
            width: '100%',
            borderRadius: '4px',
            marginBottom: '10px',
            padding: '12px 22px',
            alignSelf: 'stretch',
            display: 'inline-flex',
            alignItems: 'flex-start',
            backgroundColor: isError ? alpha(theme.palette.red.dark2, 0.08) : theme.palette.dev.custom05,
            p: {
                fontWeight: 400,
                fontSize: '12px',
                lineHeight: '18px',
                whiteSpace: 'normal',
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
                color: isError ? theme.palette.athos.custom02 : theme.palette.athos.custom02,
            },
            svg: {
                width: '16px',
                height: '16px',
                cursor: 'pointer',
            },
            a: {
                color: theme.palette.athos.custom03,
                div: {
                    display: 'inline'
                }
            },
        }
    )
);

export const BeaconBoostMenuContent = styled(Box)({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
});

export const BeaconBoostMenuLabel = styled(Typography)({
    fontSize: '14px',
    lineHeight: '24px',
    fontWeight: '400px',
    color: theme.palette.purple.dark
});

export const BoostMenuLabel = styled(Typography)({
    fontSize: '14px',
    lineHeight: '24px',
    fontWeight: '400px'
});

export const BeaconBoostBadge = styled(Box)({
    gap: '4px',
    width: '54px',
    lineHeight: 1,
    height: '18px',
    display: 'flex',
    fontWeight: 600,
    fontSize: '11px',
    padding: '2px 8px',
    borderRadius: '4px',
    alignItems: 'center',
    background: theme.palette.purple.dark,
    color: theme.palette.primary.contrastText,
    svg: {
        width: '12px',
        height: '12px',
        color: theme.palette.primary.contrastText
    }
});

export const ButtonTitleLabel = styled(Typography)({
    textAlign: 'center',
    color: theme.palette.athos.custom03

});

export const BoostSelect = styled(StandardSelect)({
    '& .MuiOutlinedInput-notchedOutline': {
        borderRadius: '6px',
        borderColor: theme.palette.athos.custom03
    },
    '&&': {
        height: '30px',
    },
    '& .MuiSelect-select': {
        paddingTop: '4px',
        paddingBottom: '4px',
    },
    'svg': {
        height: '16px',
        width: '16px'
    }
});

export const BoostSelectLabelBox = styled(Box)({
    gap: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
});
