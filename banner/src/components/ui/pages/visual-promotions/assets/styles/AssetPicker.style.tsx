import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const PickerBody = styled(Box)({
    gap: '16px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
});

export const PickerToolbar = styled(Box)({
    gap: '12px',
    display: 'flex',
    alignItems: 'center',
    '& > :first-child': {
        flex: 1,
        width: 'auto',
    },
    '& > :last-child': {
        flex: '0 0 auto',
    },
});

// Three cards a row, scrolling inside the dialog when there are many.
export const CardGrid = styled(Box)({
    gap: '12px',
    display: 'grid',
    maxHeight: '420px',
    overflowY: 'auto',
    padding: '4px',
    margin: '-4px',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
});

export const AssetCard = styled('button',
    {
        shouldForwardProp: (prop) => prop !== 'selected'
    }
)<{ selected: boolean }>(({ selected }) => ({
    padding: 0,
    minWidth: 0,
    textAlign: 'left',
    cursor: 'pointer',
    overflow: 'hidden',
    borderRadius: '4px',
    font: 'inherit',
    background: theme.palette.common.white,
    border: `1px solid ${selected ? theme.palette.athos.custom03 : theme.palette.athos.custom08}`,
    boxShadow: selected ? `0 0 0 1px ${theme.palette.athos.custom03}` : 'none',
    '&:hover': {
        borderColor: theme.palette.athos.custom03,
    },
    '&:focus-visible': {
        outline: `2px solid ${theme.palette.athos.custom03}`,
        outlineOffset: '2px',
    },
}));

export const CardMedia = styled(Box)({
    height: '96px',
    display: 'flex',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.palette.athos.custom02,
    backgroundColor: theme.palette.greyColor.light4,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    img: {
        maxWidth: '100%',
        maxHeight: '100%',
        objectFit: 'contain',
    },
    '& > svg': {
        width: '28px',
        height: '28px',
    },
});

// The tick on the chosen card.
export const CardCheck = styled(Box)({
    top: '6px',
    right: '6px',
    width: '20px',
    height: '20px',
    display: 'flex',
    borderRadius: '50%',
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.palette.common.white,
    backgroundColor: theme.palette.athos.custom03,
    '& svg': {
        width: '14px',
        height: '14px',
    },
});

export const CardText = styled(Box)({
    gap: '2px',
    display: 'flex',
    padding: '8px 10px',
    flexDirection: 'column',
    '& > span': {
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
    },
    '& > span:first-of-type': {
        fontSize: '13px',
        fontWeight: 500,
        lineHeight: '20px',
        color: theme.palette.primary.main,
    },
    '& > span + span': {
        fontSize: '12px',
        lineHeight: '18px',
        color: theme.palette.athos.custom02,
    },
});

export const PickerEmpty = styled(Box)({
    fontSize: '14px',
    lineHeight: '22px',
    padding: '32px 16px',
    textAlign: 'center',
    borderRadius: '4px',
    color: theme.palette.athos.custom02,
    backgroundColor: theme.palette.greyColor.light4,
});
