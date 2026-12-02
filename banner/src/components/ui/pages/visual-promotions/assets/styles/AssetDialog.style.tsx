import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import ActionDialog from '@/components/ui/common/action-dialog/styles/Index.style';

// The console's action dialog (action-dialog/styles), wider for a form. '&&&' beats its own '&&' width.
export const WideDialog = styled(ActionDialog,
    {
        shouldForwardProp: (prop) => prop !== 'width'
    }
)<{ width: number }>(({ width }) => ({
    '&&& .MuiPaper-root': {
        width: `${width}px`,
        maxWidth: 'calc(100% - 32px)',
    },
    '&&& .MuiDialogContent-root': {
        alignItems: 'stretch',
    },
}));

export const Fields = styled(Box)({
    gap: '20px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    '& .MuiTabs-root': {
        minHeight: '36px',
    },
    textarea: {
        width: '100%',
        padding: '10px 12px',
        fontSize: '13px',
        lineHeight: '20px',
        borderRadius: '4px',
        fontFamily: 'monospace',
        resize: 'vertical',
        color: theme.palette.primary.main,
        border: `1px solid ${theme.palette.athos.custom08}`,
        '&:focus': {
            outline: `2px solid ${theme.palette.athos.custom03}`,
            outlineOffset: '-1px',
        },
    },
});

// The linked image, contained, on the preview panel's grey.
export const ImagePreview = styled(Box)({
    height: '160px',
    display: 'flex',
    marginTop: '-8px',
    overflow: 'hidden',
    borderRadius: '4px',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.palette.greyColor.light4,
    border: `1px solid ${theme.palette.athos.custom08}`,
    img: {
        maxWidth: '100%',
        maxHeight: '100%',
        objectFit: 'contain',
    },
});

// Above the fields when editing an asset banners already use.
export const Note = styled(Box)({
    fontSize: '13px',
    lineHeight: '20px',
    padding: '8px 12px',
    borderRadius: '4px',
    color: theme.palette.athos.custom06,
    backgroundColor: theme.palette.greyColor.light4,
});
