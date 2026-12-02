import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiGrid from '@/components/ui/common/elements/layout/Grid';

export const Grid = styled(MuiGrid)({
    width: '100%',
    margin: 0,
    '& > :first-of-type': {
        width: '100%',
        padding: '0 24px',
        '.MuiTableContainer-root': {
            maxHeight: 'calc(100vh - 426px)',
            '@media(max-width: 1100px)': {
                maxHeight: 'calc(100vh - 444px)'
            },
        },
        '& .Mui-TableBodyCell-DetailPanel > div': {
            width: '100%'
        },
        '& tr:nth-of-type(4n-1):not([data-pinned="true"]):not(.Mui-TableBodyCell-DetailPanel) > td': {
            backgroundColor: theme.palette.athos.custom04,
            '&:after': {
                backgroundColor: theme.palette.athos.custom04,
            }
        },
    }
});

export const OptionsHeader = styled(Box)({
    gap: 1,
    display: 'flex',
    alignItems: 'center',
    svg: {
        width: '16px',
        height: '16px',
        fill: theme.palette.deepOrange.dark4
    }
});
