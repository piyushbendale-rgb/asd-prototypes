import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

// The search row above the table. No rule above it: the page header already separates it.
export const PageToolbar = styled(Box)({
    gap: '16px',
    display: 'flex',
    margin: '0 24px',
    padding: '0 0 16px',
    alignItems: 'center',
    width: 'calc(100% - 48px)',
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

// The period dropdown and the Columns button sit at the right end of the toolbar.
export const ToolbarEnd = styled(Box)({
    gap: '16px',
    display: 'flex',
    marginLeft: 'auto',
    alignItems: 'center',
});

// Labelled "Performance period" on the border. The gap in the border is sized from the select's 14px text, the label
// from the 16px label text, so the gap is set to the label's shrunk size (12px) or the border runs through its end.
export const PeriodFilterBox = styled(Box)({
    width: '264px',
    '& .MuiInputBase-root': {
        height: '40px',
    },
    '& legend': {
        fontSize: '12px',
    },
});
