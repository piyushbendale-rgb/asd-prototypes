import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

// Under the page header, a grey canvas (the editor's preview grey) holding white cards: the Performance summary, then
// the table with its toolbar. The cards separate the two from each other and from the header.
export const ListCanvas = styled(Box)({
    width: '100%',
    paddingTop: '24px',
    minHeight: 'calc(100vh - 196px)',
    background: theme.palette.greyColor.light4,
    borderTop: `1px solid ${theme.palette.athos.custom08}`,
});

export const TableCard = styled(Box)({
    padding: '16px',
    borderRadius: '4px',
    margin: '0 24px 24px',
    width: 'calc(100% - 48px)',
    background: theme.palette.common.white,
    border: `1px solid ${theme.palette.athos.custom08}`,
});

// The search row above the table, inside the table card.
export const PageToolbar = styled(Box)({
    gap: '16px',
    width: '100%',
    display: 'flex',
    padding: '0 0 16px',
    alignItems: 'center',
});

// Same size and icon colour as the data table's search (data-table/styles muiSearchTextFieldProps).
export const SearchBox = styled(Box)({
    width: '519px',
    maxWidth: '100%',
    // '&&' so it beats the theme's small-input rule (.MuiInputBase-sizeSmall { padding: 0 }), which would put
    // the icon against the border.
    '&& .MuiInputBase-root': {
        padding: '0 8px 0 12px',
    },
    '& .MuiSvgIcon-root': {
        width: '24px',
        height: '24px',
        color: theme.palette.blueGrey.light,
    },
});

// The status dropdown beside the search, the same height as the search box.
export const StatusFilterBox = styled(Box)({
    width: '200px',
    '& .MuiInputBase-root': {
        height: '40px',
    },
});

// Labelled "Performance period" on the border. The gap in the border is sized from the select's 14px text, the label
// from the 16px label text, so the gap is set to the label's shrunk size (12px) or the border runs through its end.

