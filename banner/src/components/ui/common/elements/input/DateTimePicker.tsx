import React from 'react';
import { Dayjs } from 'dayjs';
import Icons from '@/components/ui/common/elements/Icons';
import { DateTimePickerProps } from '@mui/x-date-pickers/DateTimePicker';
import { DateTimeFieldSlotProps } from '@mui/x-date-pickers/DateTimeField/DateTimeField.types';
import { ActionBarStyles, CalendarHeaderStyle, CommonDateTimePicker, DayStyles, DesktopPaperStyles, DigitalClockItemStyles, DigitalClockSectionItemStyles, TextFieldStyles } from '@/components/ui/common/elements/input/styles/DateTimePicker.style';

const DateTimePicker: React.FC<
    DateTimePickerProps<Dayjs>
    & {
        slot?: DateTimeFieldSlotProps<Dayjs, boolean>;

    }
> = (
    {
        slot,
        ...props
    }
) => {
        return (
            <CommonDateTimePicker  {...props as DateTimePickerProps<Dayjs, boolean>}
                slots={{ openPickerIcon: Icons.DateRange, clearIcon: Icons.RemoveCircleOutline }}
                timeSteps={{ minutes: 1 }}
                slotProps={{
                    ...slot,
                    field: { clearable: true },
                    actionBar: {
                        sx: ActionBarStyles
                    },
                    digitalClockSectionItem: {
                        sx: DigitalClockSectionItemStyles
                    },
                    calendarHeader: {
                        sx: CalendarHeaderStyle
                    },
                    digitalClockItem: {
                        sx: DigitalClockItemStyles
                    },
                    desktopPaper: {
                        sx: DesktopPaperStyles
                    },
                    day: {
                        sx: DayStyles
                    },
                    textField: {
                        ...slot?.textField,
                        sx: TextFieldStyles
                    },
                    popper: {
                        modifiers: [
                            {
                                name: 'flip',
                                enabled: true,
                                options: {
                                    fallbackPlacements: ['top-start'],
                                },
                            },
                            {
                                name: 'preventOverflow',
                                enabled: true,
                                options: {
                                    padding: 8,
                                },
                            },
                        ],
                    },
                }}
            />
        );
    };
export default DateTimePicker;
