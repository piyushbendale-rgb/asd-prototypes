import theme from '@/components/theme';
import { Box, styled } from '@mui/material';
import MuiGrid from '@/components/ui/common/elements/layout/Grid';

export const Grid = styled(MuiGrid,
    {
        shouldForwardProp: (prop) => prop !== 'hasDetailPanel'
    }
)<
    {
        hasDetailPanel: boolean
    }
>((
    {
        hasDetailPanel
    }
) => {
    return {
        width: '100%',
        margin: 0,
        '& .MuiTableBody-root tr.Mui-TableBodyCell-DetailPanel > td': {
            minHeight: 0,
            height: 'auto',
        },
        '& > :first-of-type': {
            width: '100%',
            minWidth: 0,
            boxSizing: 'border-box',
            padding: '0 24px',
            '.MuiTableContainer-root': {
                maxHeight: 'calc(100vh - 362px)'
            },
            ...(hasDetailPanel ? {
                '& tr:nth-of-type(4n-1):not([data-pinned="true"]):not(.Mui-TableBodyCell-DetailPanel) > td': {
                    backgroundColor: theme.palette.athos.custom04,
                    '&:after': {
                        backgroundColor: theme.palette.athos.custom04,
                    }
                },
            } : {}),
        }
    };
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

export const HistoryDetails = styled(Box)(({ theme }) => ({
    display: 'grid',
    width: 'calc(100% - 10px)',
    minWidth: 0,
    height: 'fit-content',
    alignContent: 'start',
    alignItems: 'start',
    gridAutoRows: 'min-content',
    boxSizing: 'border-box',
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
    gap: '8px 20px',
    margin: '10px',
    padding: '10px',
    backgroundColor: theme.palette.background.default,
    [theme.breakpoints.down('md')]: {
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    },
    [theme.breakpoints.down('sm')]: {
        gridTemplateColumns: 'minmax(0, 1fr)',
        padding: '5px',
    },
}));

export const DetailSection = styled('section')(({ theme }) => ({
    minWidth: 0,
    '&:first-of-type': { gridColumn: '1 / -1' },
    '& h3': {
        margin: '0 0 6px',
        paddingBottom: '4px',
        borderBottom: `1px solid ${theme.palette.divider}`,
        fontSize: '14px',
        fontWeight: 600,
        color: theme.palette.primary.main,
    },
}));

export const DetailFields = styled('dl')(({ theme }) => ({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: '4px',
    margin: 0,
    'section:first-of-type &': {
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
        gap: '4px 20px',
    },
    '& > div': {
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        gap: '8px',
    },
    '& dt': { fontSize: '12px', color: theme.palette.text.secondary },
    '& dd': {
        margin: 0,
        fontSize: '12px',
        textAlign: 'right',
        fontWeight: 500,
        color: theme.palette.primary.main,
        overflowWrap: 'anywhere',
        fontVariantNumeric: 'tabular-nums',
    },
}));

export const ActiveChip = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'isPaused'
    }
)<
    {
        isPaused: boolean
    }
>((
    {
        isPaused
    }
) => {
    return {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        '&&& .MuiChip-colorDefault': {
            backgroundColor: isPaused ? theme.palette.amber.light4 : 'rgba(33, 150, 243, 0.30)', //TODO: Color not available in pallette
            color: theme.palette.primary.main,
            borderRadius: '4px'
        },
    };
});
