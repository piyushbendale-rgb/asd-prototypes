import { styled } from '@mui/material';

export const HighlightedSpan = styled('span')({
    backgroundColor: 'rgb(255, 230, 155)', // TODO: Custom color from data-table highlight not available in palette
    borderRadius: '2px',
    padding: '3px 0px',
});

export const Span = styled('span')({
    padding: '3px 0px',
});
