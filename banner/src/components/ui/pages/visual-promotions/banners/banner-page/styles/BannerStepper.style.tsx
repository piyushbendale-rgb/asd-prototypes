import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiStepper from '@/components/ui/common/elements/navigation/Stepper/Index';

// A white bar under the page header, full width, with a line below it: the steps on the same 24px edge as the
// title, the buttons on the right.
export const StepperBar = styled(Box)({
    gap: '24px',
    width: '100%',
    display: 'flex',
    padding: '10px 24px',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: theme.palette.common.white,
    borderTop: `1px solid ${theme.palette.athos.custom08}`,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
});

// Numbered steps with a chevron between them. Upcoming: slate circle, dark label. Current and done: athos blue
// (done shows a tick).
export const Stepper = styled(MuiStepper)({
    alignItems: 'center',
    '& > svg': {
        flexShrink: 0,
        margin: '0 12px',
        width: '20px',
        height: '20px',
        color: theme.palette.athos.custom11,
    },
    '& .MuiStep-root': {
        padding: 0,
    },
    '& .MuiStepButton-root': {
        margin: 0,
        padding: '8px',
        borderRadius: '4px',
        justifyContent: 'flex-start',
        '&:focus-visible': {
            outline: `2px solid ${theme.palette.athos.custom03}`,
        },
    },
    // The first step's icon lines up with the page title: its button's 8px padding sits outside the 24px edge.
    '& .MuiStep-root:first-of-type .MuiStepButton-root': {
        marginLeft: '-8px',
    },
    '& .MuiStepLabel-iconContainer': {
        paddingRight: '8px',
    },
    '& .MuiStepIcon-root': {
        width: '20px',
        height: '20px',
        // athos.custom02 so the white number passes AA (5.7:1).
        color: theme.palette.athos.custom02,
        '&.Mui-active, &.Mui-completed': {
            color: theme.palette.athos.custom03,
        },
    },
    '& .MuiStepIcon-text': {
        fontSize: '12px',
        fontWeight: 500,
        fill: theme.palette.common.white,
    },
    // Same size as the console's tabs' text, sentence case.
    '& .MuiStepLabel-label': {
        fontSize: '13px',
        fontWeight: 400,
        lineHeight: '20px',
        color: theme.palette.athos.main,
        '&.Mui-active': {
            fontWeight: 500,
            color: theme.palette.athos.custom03,
        },
        '&.Mui-completed': {
            color: theme.palette.athos.main,
        },
    },
});

// Cancel, Back, Next / Create, 12px apart.
export const StepActions = styled(Box)({
    gap: '12px',
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
});
