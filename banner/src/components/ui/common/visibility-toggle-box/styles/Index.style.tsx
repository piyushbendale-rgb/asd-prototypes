import theme from '@/components/theme';
import { Box, styled } from '@mui/material';

export const VisibilityBox = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isVisible',
})<{
    isVisible: boolean;
}>(({ isVisible }) => ({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    fontSize: '14px',
    fontWeight: '400',
    overflow: 'hidden',
    padding: '10px 8px',
    borderRadius: '4px',
    justifyContent: 'space-between',
    border: `1px solid ${theme.palette.greyColor.light2}`,
    color: isVisible
        ? theme.palette.greyColor.dark2
        : theme.palette.blueGrey.light3,

    // Content + drag + text
    '> div:first-child': {
        minWidth: 0,
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
    },

    p: {
        minWidth: 0,
        maxWidth: '100%',
        fontSize: '14px',
        fontWeight: '400',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
    },

    // Eye button
    '> button': {
        flexShrink: 0,
    },

    svg: {
        height: '16px',
        width: '16px',
        color: isVisible
            ? theme.palette.greyColor.dark2
            : theme.palette.blueGrey.light3,
    },
}));
