import theme from '@/components/theme';
import { styled } from '@mui/material';
import { DateTimePicker as MuiDateTimePicker } from '@mui/x-date-pickers/DateTimePicker';

export const CommonDateTimePicker = styled(MuiDateTimePicker)({
    '&& .MuiInputBase-root': {
        padding: '16.5px 12px',
        maxWidth: '262px',
        input: {
            paddingLeft: '0px',
            fontSize: '16px',
            color: theme.palette.greyColor.dark3
        }
    },
});

export const CalendarHeaderStyle = {
    borderBottom: '1px solid' + theme.palette.greyColor.light2,
};

export const ActionBarStyles = {
    padding: '20px 16px',
    '& button': {
        width: '50px',
        border: '1px solid' + theme.palette.greyColor.light2,
        padding: '0px 16px'
    }
};

export const DigitalClockSectionItemStyles = {
    width: '76px',
    height: '48px',
    margin: 0,
    fontSize: '16px',
    '&:first-of-type': {
        marginTop: '0px',
        borderLeft: `1px solid ${theme.palette.greyColor.light2}`,
    },
    '&:hover': {
        backgroundColor: theme.palette.black.light5,
    },
    '&.Mui-selected': {
        backgroundColor: theme.palette.purple.light5,
        color: theme.palette.black.main,
        '&:hover': {
            backgroundColor: theme.palette.black.light5,
        },
    }
};

export const DigitalClockItemStyles = {
    width: '100%',
};

export const DesktopPaperStyles = {
    boxShadow: '0px 5px 5px 0px rgba(0, 0, 0, 0.20)', //TODO: Color not available in palette
    '& ul': {
        width: '100%',
        overflowY: 'auto',
        '&::-webkit-scrollbar': {
            width: '4px',
        },
        '&::-webkit-scrollbar-track': {
            backgroundColor: 'transparent',
        },
        '&::-webkit-scrollbar-thumb': {
            backgroundColor: theme.palette.blueGrey.light4,
        },
        '&::-webkit-scrollbar-thumb:hover': {
            backgroundColor: theme.palette.blueGrey.light4,
        },
        '& .MuiMultiSectionDigitalClockSection-root': {
            width: '100%'
        }
    }
};

export const DayStyles = {
    '&&.Mui-selected': {
        '&:hover': {
            backgroundColor: theme.palette.elevation.main,
        },
    },
    '&[aria-selected="true"]': {
        backgroundColor: theme.palette.primary.main,
    },
    ':hover': {
        backgroundColor: theme.palette.black.light5,
    }
};

export const TextFieldStyles = {
    padding: '0px 0px',
    fontSize: '16px',
    
    '&& .MuiFormHelperText-root': {
        fontSize: '12px',
        color: theme.palette.dev.custom03,
        minHeight: '0'
    },
    '&& .MuiInputBase-root': {
        gap: '0px'
    },
};
