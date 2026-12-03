import theme from '@/components/theme';
import { segmentedButtons } from '@/components/ui/pages/visual-promotions/banners/styles/Segmented.style';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

// Page body, as the console's form sub-pages (data-sources/csv/styles/CSVForm.style Container).
export const Container = styled(Box)({
    margin: '20px 24px 0',
    width: 'calc(100% - 48px)',
});

// Builder on the left at a fixed width, the preview takes the rest of the page edge to edge. Both run at least to
// the bottom of the window (minHeight is set by the form, from where the columns start).
export const Columns = styled(Box)({
    width: '100%',
    display: 'flex',
    alignItems: 'stretch',
});

// The current step's card, then Back / Next. wide: the Campaigns step, whose table needs the room more than the
// preview does (the preview keeps the rest).
export const MainColumn = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'wide',
})<{ wide?: boolean }>(({ wide }) => ({
    minWidth: 0,
    flex: wide ? '0 0 min(800px, 60%)' : '0 0 488px',
    padding: '20px 24px 24px',
}));

// The preview side: grey from the stepper to the bottom of the page.
export const SideColumn = styled(Box)({
    flex: 1,
    minWidth: 0,
    padding: '20px 24px 24px',
    background: theme.palette.greyColor.light4,
    borderLeft: `1px solid ${theme.palette.athos.custom08}`,
});

// The preview stays in view while the builder scrolls: below the 68px top nav (top-nav/styles, sticky) + 20px.
export const SidePreview = styled(Box)({
    top: '88px',
    position: 'sticky',
});

// Desktop / mobile as two icon buttons joined together, in the banner pages' tab style: grey outline, the chosen
// one filled in the dark text colour.
export const DeviceToggle = styled(Box)({
    display: 'flex',
    overflow: 'hidden',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.blueGrey.light4}`,
    background: theme.palette.common.white,
    '& .MuiIconButton-root': {
        width: '40px',
        height: '30px',
        borderRadius: 0,
        color: theme.palette.athos.custom02,
        '&:hover': {
            background: theme.palette.athos.custom09,
        },
        '&.selected, &.selected:hover': {
            color: theme.palette.common.white,
            background: theme.palette.primary.main,
        },
        svg: {
            width: '18px',
            height: '18px',
        },
    },
    // Each IconButton sits in its own box (the console's IconButton wraps it for the tooltip).
    '& > div + div .MuiIconButton-root': {
        borderLeft: `1px solid ${theme.palette.blueGrey.light4}`,
    },
});

// One step's questions, straight on the page (no box around them): the step's title, then its fields, split by the
// sections' own lines.
export const Card = styled(Box)({
    marginBottom: '16px',
});

export const CardHead = styled(Box)({
    marginBottom: '16px',
});

// Same as the CSV section title and subtitle (CSVForm.style Title / SubTitle).
export const CardTitle = styled(Typography)({
    fontSize: '16px',
    fontWeight: '600',
    lineHeight: '28px',
    color: theme.palette.athos.main,
});

export const CardSubtitle = styled(Typography)({
    fontSize: '14px',
    fontWeight: '400',
    lineHeight: '22px',
    whiteSpace: 'normal',
    color: theme.palette.athos.custom02,
});

// Product columns and rows for an Inline banner, side by side under the placement grid.
export const InlineSizeRow = styled(Box)({
    gap: '12px',
    display: 'flex',
    marginTop: '16px',
    '& > .MuiFormControl-root': {
        flex: 1,
        minWidth: 0,
    },
});

// Start and end pickers side by side, each half of the builder column.
export const ScheduleRow = styled(Box)({
    gap: '12px',
    display: 'flex',
    '& > .MuiFormControl-root': {
        flex: 1,
        minWidth: 0,
    },
    '& .MuiTextField-root': {
        width: '100%',
    },
    // Half-width fields: tighter clear and calendar buttons so the whole date and time (with AM / PM) fit.
    '&& .MuiInputBase-root': {
        maxWidth: 'none',
        paddingLeft: '10px',
        paddingRight: '6px',
    },
    '& .MuiInputAdornment-root': {
        marginLeft: '2px',
    },
    '& .MuiInputAdornment-root .MuiIconButton-root': {
        padding: '2px',
        marginRight: 0,
    },
    // The shared picker's text is 16px (DateTimePicker.style CommonDateTimePicker); match the Banner Name field.
    // One more class than its '&& .MuiInputBase-root input' so this wins.
    '&& .MuiFormControl-root .MuiInputBase-root input': {
        fontSize: '14px',
    },
});

// Draft / Enabled / Disabled on one line.
// The theme gives radio groups a blueGrey.light5 band; in a white card that reads as a selection, so it's dropped.
export const StatusOptions = styled(Box)({
    marginTop: '4px',
    '&& .MuiRadioGroup-root': {
        background: 'transparent',
    },
    '&& .MuiFormControlLabel-root': {
        marginLeft: '-9px',
        marginRight: '24px',
    },
    '&& .MuiFormControlLabel-label': {
        fontSize: '14px',
        color: theme.palette.primary.main,
    },
});

// Campaigns: the search on the left and the All / Global / Local filter on the right, on one row, then every campaign
// with a switch that puts this banner in it.
export const CampaignsToolbar = styled(Box)({
    gap: '16px',
    display: 'flex',
    flexWrap: 'wrap',
    marginBottom: '12px',
    alignItems: 'center',
    justifyContent: 'space-between',
    '& > :first-of-type': {
        flex: '0 1 360px',
        minWidth: '220px',
    },
    // Smaller than the theme's 16px input text, so the search reads as a tool, not a field to fill in.
    '& .MuiInputBase-input': {
        fontSize: '14px',
    },
    '&& .MuiInputBase-root': {
        height: '36px',
    },
    // All / Global / Local, in the banner pages' tab style.
    '& .MuiButtonGroup-root': segmentedButtons(36),
});

export const CampaignsTable = styled('table')({
    width: '100%',
    borderCollapse: 'collapse',
    tableLayout: 'fixed',
    '& th': {
        fontSize: '12px',
        fontWeight: 500,
        lineHeight: '18px',
        textAlign: 'left',
        padding: '8px',
        color: theme.palette.athos.custom02,
        borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    },
    '& td': {
        fontSize: '14px',
        lineHeight: '20px',
        padding: '6px 8px',
        verticalAlign: 'middle',
        color: theme.palette.athos.main,
        borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    },
    '& th:first-of-type, & td:first-of-type': {
        width: '64px',
        paddingLeft: 0,
    },
    '& th:nth-of-type(3), & td:nth-of-type(3)': {
        width: '72px',
    },
    '& th:nth-of-type(4), & td:nth-of-type(4)': {
        width: '32%',
        overflowWrap: 'anywhere',
    },
    '& th:last-of-type, & td:last-of-type': {
        width: '104px',
        paddingRight: 0,
    },
    '& tbody tr:hover td': {
        background: theme.palette.athos.custom04,
    },
});

export const CampaignTitle = styled('label')({
    display: 'block',
    cursor: 'pointer',
    overflowWrap: 'anywhere',
});

// The "In <placement>" cell: "Empty", or the banner already there as a warning (icon and warning colour), which
// becomes "Replaces <banner>" once this banner is switched on there.
export const PlacementTaken = styled('span', {
    shouldForwardProp: (prop) => prop !== 'empty',
})<{ empty?: boolean }>(({ empty }) => ({
    gap: '6px',
    display: 'inline-flex',
    alignItems: 'flex-start',
    color: empty ? theme.palette.athos.custom02 : theme.palette.deepOrange.dark4,
    fontWeight: empty ? 400 : 500,
    '& .MuiSvgIcon-root': {
        flex: '0 0 auto',
        fontSize: '18px',
        marginTop: '1px',
    },
}));

// Inline: "Position 3" and a Change button, then the other inline banners in the campaign, one per line.
export const InlinePosition = styled('span')({
    gap: '4px',
    display: 'flex',
    alignItems: 'center',
    '& strong': {
        fontWeight: 500,
    },
    '& .MuiButton-root': {
        minWidth: 0,
        padding: '0 6px',
        color: theme.palette.athos.custom03,
    },
    '& ~ span': {
        display: 'block',
    },
});

export const CampaignsEmpty = styled(Typography)({
    fontSize: '14px',
    lineHeight: '22px',
    padding: '16px 0',
    color: theme.palette.athos.custom02,
});

export const NotFound = styled(Box)({
    gap: '16px',
    display: 'flex',
    padding: '48px 0',
    alignItems: 'center',
    flexDirection: 'column',
});
