import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const TagInput = styled(Box)({
    display: 'flex',
    marginTop: '8px',
    alignItems: 'baseline',
    flexDirection: 'column',
    '&& .MuiSelect-select': {
        width: '162px',
        height: '40px'
    },
    '& .MuiInputBase-root': {
        height: '40px'
    },
});

export const SectionContainer = styled(Box)({
    marginTop: '10px',
    p: {
        fontSize: '16px',
        fontWeight: '400',
        color: theme.palette.greyColor.dark2,
    }
});

export const Note = styled(Box)({
    gap: '6px',
    width: '100%',
    padding: '12px 32px',
    height: 'max-content',
    display: 'inline-flex',
    justifyContent: 'start',
    alignItems: 'flex-start',
    background: '#FFF3E0', // TODO:Color not available in pallette
    '& span': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.primary.main,
    },
    '& p': {
        fontSize: '14px',
        fontWeight: '600',
        lineHeight: '22px',
        color: theme.palette.black.dark5
    }
});


export const Dialog = styled(CommonDialog)`
    .MuiDialog-paper {
        border-radius:0px;
        :not(.MuiDialog-paperFullScreen) {
            width: 896px;
            height: auto;
            margin: 10px;
            max-width: 896px;
            overflow: hidden;
            max-height: 600px;
        }
    }
    .MuiDialogTitle-root {
        width: 896px;
        display: flex;
        font-size: 24px;
        font-weight: 600;
        line-height: 32px;
        padding: 29px 32px;
        font-style: normal;
        font-family: Manrope;
        align-items: flex-start;
        color: ${theme.palette.greyColor.dark3};
        borderBottom: 1px solid ${theme.palette.athos.custom08};
    }
    .MuiDialogContent-root {
        padding: 0px;
        overflow: hidden;
    }

    && div[data-dialog='body'] {
        overflow: hidden;
    }
`;

export const SectionTitle = styled(Typography)({
    fontSize: '16px',
    fontWeight: '400',

    color: theme.palette.primary.main,
});

export const SectionSubtitle = styled(Typography)({
    fontSize: '14px',
    marginTop: '1px',

    color: theme.palette.greyColor.dark2,
});

export const Section = styled(Box)({
    display: 'flex',
    padding: '22px 0px',
    flexDirection: 'column',
    justifyContent: 'space-between',
    '&& .MuiFormControlLabel-label': {
        color: theme.palette.black.light,
        fontSize: '14px',
        fontWeight: '600'
    },
});
