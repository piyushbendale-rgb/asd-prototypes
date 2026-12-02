import { Theme } from '@mui/material';

const dateTimePicker = {
    MuiPickersLayout: {
        styleOverrides: {
            root: ({ theme }: { theme: Theme }) => ({
                '& .MuiDateCalendar-root': {
                    width: '252px',
                    maxHeight: '280px',
                    '& .MuiPickersCalendarHeader-root': {
                        paddingLeft: '12px',
                    },
                    '& .MuiPickersCalendarHeader-label': {
                        marginRight: '0',
                        fontSize: '14px'
                    },
                    '& .MuiDayCalendar-weekDayLabel': {
                        width: '30px',
                        height: '30px',
                    },
                    '& .MuiPickersSlideTransition-root': {
                        minHeight: '195px',
                        '& .MuiButtonBase-root': {
                            width: '30px',
                            height: '30px',
                        },
                        '& .MuiPickersDay-root': {
                            width: '30px',
                            height: '30px'
                        },
                        '& .MuiPickersDay-root[aria-selected="true"]': {
                            backgroundColor: theme.palette.primary.dark
                        }
                    }
                },
                '& .MuiMultiSectionDigitalClock-root': {
                    maxHeight: '280px !important',
                    ul: {
                        width: '65px',
                        li: {
                            width: '65px',
                            height: '52px',
                            color: theme.palette.primary.main
                        },
                        'li.Mui-selected': {
                            backgroundColor: theme.palette.athos.custom08
                        },
                    },
                    '& ul[aria-label="Select meridiem"]': {
                        overflow: 'hidden'
                    },
                    '& ul::after': {
                        height: 'auto'
                    }
                },
                '& .MuiDialogActions-root': {
                    padding: '10px',
                    button: {
                        height: '30px'
                    }
                }
            }),
        },
    },
};

export default dateTimePicker;
