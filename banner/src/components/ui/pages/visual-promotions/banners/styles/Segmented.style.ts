import theme from '@/components/theme';

// One look for every set of tabs on the banner pages (Setup / Performance, 7 / 30 / 90 days, All / Global / Local,
// and the preview's desktop / mobile): a console ButtonGroup of outlined buttons, grey text and outline, the chosen
// one filled in the dark text colour (primary.main). Not the action blue, so they don't compete with Add New Banner
// or Save Banner. Spread into a styled() wrapper around the ButtonGroup; the chosen button has aria-pressed="true".
export const segmentedButtons = (height = 36) => ({
    '& .MuiButton-root': {
        height: `${height}px`,
        padding: '0 14px',
        fontSize: '13px',
        fontWeight: 400,
        whiteSpace: 'nowrap',
        color: theme.palette.athos.custom02,
        borderColor: theme.palette.blueGrey.light4,
        background: theme.palette.common.white,
        '&:hover': {
            background: theme.palette.athos.custom09,
            borderColor: theme.palette.blueGrey.light4,
        },
        '& .MuiSvgIcon-root': {
            fontSize: '18px',
        },
    },
    '& .MuiButton-root[aria-pressed="true"], & .MuiButton-root[aria-pressed="true"]:hover': {
        fontWeight: 500,
        color: theme.palette.common.white,
        background: theme.palette.primary.main,
        borderColor: theme.palette.primary.main,
    },
    '& .MuiButtonGroup-grouped:not(:first-of-type)': {
        marginLeft: '-1px',
    },
});
