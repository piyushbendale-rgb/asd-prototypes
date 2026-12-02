import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const ContentBox = styled(Box)({
    gap: '4px',
    width: '100%',
    display: 'flex',
    margin: '5px 0 0',
    alignSelf: 'stretch',
    lineBreak: 'anywhere',
    alignItems: 'center',
    svg: {
        height: '16px',
        width: '16px',
        color: theme.palette.primary.main
    },
});

export const SearchContentBox = styled(ContentBox)({
    alignItems: 'center',
    svg: {
        margin: '0',
        width: '16px',
        height: '16px',
        color: theme.palette.greyColor.dark
    }
});

export const ContentKey = styled(Typography, {
    shouldForwardProp: (prop) => prop !== 'width'
})<
    {
        width?: string
    }
>((
    {
        theme,
        width
    }
) => ({
    flexGrow: 1,
    flexShrink: 0,
    fontWeight: 400,
    maxWidth: '100%',
    fontSize: '12px',
    lineBreak: 'auto',
    lineHeight: '20px',
    color: theme.palette.athos.custom02,
    ...(width ? { width } : {}),
}));

export const ContentValue = styled(Typography, {
    shouldForwardProp: (prop) => prop !== 'width'
})<
    {
        width?: string
    }
>((
    {
        theme,
        width
    }
) => ({
    flexShrink: 0,
    fontWeight: 400,
    fontSize: '12px',
    overflow: 'auto',
    textAlign: 'right',
    lineHeight: '20px',
    maxHeight: '250px',
    wordWrap: 'break-word',
    color: theme.palette.athos.custom02,
    ...(width ? { width } : {}),
}));

export const ContentValuePts = styled(Typography, {})<{}>((
    {
        theme,
    }
) => ({
    display: 'flex',
    fontSize: '11px',
    fontWeight: '500',
    padding: '0 10px',
    textAlign: 'center',
    alignItems: 'center',
    color: theme.palette.athos.custom02,
    background: theme.palette.primary.contrastText,
    border: `1px solid ${theme.palette.athos.custom02}`,
}));

export const ContentValueTotal = styled(Typography, {})<{}>((
    {
        theme,
    }
) => ({
    display: 'flex',
    fontSize: '11px',
    fontWeight: '700',
    padding: '0 10px',
    textAlign: 'center',
    alignItems: 'center',
    color: theme.palette.primary.main,
    background: theme.palette.primary.contrastText,
    border: `1px solid ${theme.palette.primary.main}`,
}));

export const ContentFields = styled(Typography)({
    padding: '7px',
    fontSize: '12px',
    overflow: 'auto',
    fontWeight: '400',
    lineHeight: '20px',
    maxHeight: '100px',
    margin: '4px 0 10px 0',
    color: theme.palette.athos.custom02,
    background: theme.palette.greyColor.light5,
    '&::-webkit-scrollbar-track': {
        backgroundColor: theme.palette.blueGrey.light4,
    },
    '&::-webkit-scrollbar-thumb': {
        backgroundColor: theme.palette.blueGrey.light3,
    },
    span: {
        fontSize: '12px',
        fontWeight: '400',
        padding: '0 12px',
        lineHeight: '20px',
        borderRadius: '4px',
        textAlign: 'center',
        margin: '0 8px 8px 0',
        display: 'inline-flex',
        color: theme.palette.athos.custom02,
        background: theme.palette.primary.contrastText,
    }
});

export const Container = styled(Box)({
    gap: '10px',
    display: 'flex',
    margin: '8px 0',
    alignSelf: 'stretch',
    '@media(max-width: 750px)': {
        display: 'block'
    },
});

export const ProductContainer = styled(Box)({
    position: 'relative',
    gap: '8px',
    display: 'grid',
    maxWidth: '100%',
    boxSizing: 'border-box',
    justifyContent: 'center',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gridAutoRows: '1fr',
});

export const SlotChip = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'slotColor',
    }
)<
    {
        slotColor?: string
    }
>(
    ({ slotColor }) => ({
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        padding: '2px 4px',
        borderRadius: '4px',
        border: `1px solid ${slotColor}`,
        background: `${slotColor}20`,
        color: slotColor,
        fontSize: '12px',
        fontStyle: 'normal',
        fontWeight: 400,
        lineHeight: '150%',
        whiteSpace: 'nowrap',
    })
);

export const SlotIndexBadge = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'slotColor',
    }
)<
    {
        slotColor?: string
    }
>(
    ({ slotColor }) => ({
        width: '20px',
        height: '20px',
        borderRadius: '50%',
        background: slotColor,
        color: '#FFF',
        textAlign: 'center',
        fontSize: '12px',
        fontStyle: 'normal',
        fontWeight: 400,
        lineHeight: '20px',
    })
);

export const PreviewCardWrapper = styled(Box)({
    position: 'relative',
    width: '100%',
    height: '100%',
    '& > div': {
        width: '100%',
        height: '100%',
    },
});
