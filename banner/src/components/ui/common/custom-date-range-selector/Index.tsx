import dayjs, { Dayjs } from 'dayjs';
import React, { useReducer } from 'react';
import { ToggleButton } from '@mui/material';
import Icons from '@/components/ui/common/elements/Icons';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DropDownButton, UpdateButton, DateMenu, DateToggleButtonGroup, Container } from '@/components/ui/common/custom-date-range-selector/styles/Index.style';

type State = {
    anchorEl: HTMLElement | null;
    period: number | 'custom';
    startDate: Dayjs;
    endDate: Dayjs;
    buttonLabel: string;
    startError: boolean;
    endError: boolean;
};

type Action = { type: 'OPEN'; payload: HTMLElement }
    | { type: 'CLOSE' }
    | { type: 'SET_PERIOD'; payload: number | 'custom' }
    | { type: 'SET_START_DATE'; payload: Dayjs }
    | { type: 'SET_END_DATE'; payload: Dayjs }
    | { type: 'SET_BUTTON_LABEL'; payload: string }
    | { type: 'SET_START_ERROR'; payload: boolean }
    | { type: 'SET_END_ERROR'; payload: boolean };

const reducer = (state: State, action: Action): State => {
    switch (action.type) {
        case 'OPEN':
            return { ...state, anchorEl: action.payload };
        case 'CLOSE':
            return { ...state, anchorEl: null };
        case 'SET_PERIOD':
            if (action.payload === 'custom') {
                return { ...state, period: 'custom' };
            }
            const endDate = dayjs().subtract(1, 'day');
            return {
                ...state,
                period: action.payload,
                startDate: endDate.subtract(action.payload - 1, 'day'),
                endDate,
            };
        case 'SET_START_DATE':
            return { ...state, startDate: action.payload };
        case 'SET_END_DATE':
            return { ...state, endDate: action.payload };
        case 'SET_BUTTON_LABEL':
            return {
                ...state,
                buttonLabel: action.payload,
                anchorEl: null,
            };
        case 'SET_START_ERROR':
            return { ...state, startError: action.payload };
        case 'SET_END_ERROR':
            return { ...state, endError: action.payload };
        default:
            return state;
    }
};

const DateRangeSelectorDropdown: React.FC<
    {
        onUpdate: (_startDate: string, _endDate: string, _period: number | 'custom') => void;
        periods?: number[];
        initialPeriod?: number | 'custom';
        initialStartDate?: string;
        initialEndDate?: string;
        customLastDateLabel?: string;
        customDateLabel?: string;
        customTextLabel?: string;
        customDateUpdateLabel?: string;
        startDateLabel?: string;
        endDateLabel?: string;
        dateErrorTextLabel?: string;
    }
> = (
    {
        onUpdate,
        periods = [7, 14, 30],
        initialPeriod,
        initialStartDate,
        initialEndDate,
        customLastDateLabel,
        customDateLabel,
        customTextLabel,
        customDateUpdateLabel,
        startDateLabel,
        endDateLabel,
        dateErrorTextLabel,
    }
) => {
        const initEnd = initialEndDate ? dayjs(initialEndDate) : dayjs().subtract(1, 'day');
        const fallbackDays = typeof initialPeriod === 'number' ? initialPeriod : 7;
        const initStart = initialStartDate ? dayjs(initialStartDate) : initEnd.subtract(fallbackDays - 1, 'day');

        const detectedPeriod = initialPeriod ?? periods.find(period => initEnd.diff(initStart, 'day') + 1 === period) ?? 'custom';
        const initialLabel =
            detectedPeriod === 'custom'
                ? `${initStart.format('D MMM YYYY')} - ${initEnd.format('D MMM YYYY')}`
                : customLastDateLabel?.replace('__DATE__', String(detectedPeriod)) ?? '';

        const [state, dispatch] = useReducer(reducer, {
            anchorEl: null,
            period: detectedPeriod,
            startDate: initStart,
            endDate: initEnd,
            buttonLabel: initialLabel,
            startError: false,
            endError: false,
        });

        const { anchorEl, period, startDate, endDate, buttonLabel } = state;
        const open = Boolean(anchorEl);

        const handleUpdate = () => {
            onUpdate(startDate.format('YYYY-MM-DD'), endDate.format('YYYY-MM-DD'), period);
            dispatch({
                type: 'SET_BUTTON_LABEL', payload: period === 'custom'
                    ? `${startDate.format('D MMM YYYY')} - ${endDate.format('D MMM YYYY')}`
                    : customLastDateLabel?.replace('__DATE__', String(period)) ?? ''
            });
        };

        return (
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DropDownButton
                    variant='contained'
                    focusRipple={false}
                    disableRipple
                    disableFocusRipple
                    disableTouchRipple
                    onClick={e => dispatch({ type: 'OPEN', payload: e.currentTarget })}>
                    {buttonLabel}
                    {open ? <Icons.KeyboardArrowUp /> : <Icons.KeyboardArrowDown />}
                </DropDownButton>

                <DateMenu anchorEl={anchorEl} open={open} onClose={() => dispatch({ type: 'CLOSE' })}>
                    <DateToggleButtonGroup
                        exclusive
                        fullWidth
                        value={period}
                        sx={{ mb: 2 }}
                        onChange={(_, v) => v && dispatch({ type: 'SET_PERIOD', payload: v })}
                    >
                        {periods.map(period => (
                            <ToggleButton key={period} value={period}>
                                {customDateLabel?.replace('__DATE__', String(period))}
                            </ToggleButton>
                        ))}
                        <ToggleButton value='custom'>{customTextLabel}</ToggleButton>
                    </DateToggleButtonGroup>

                    {period === 'custom' && (
                        <Container>
                            <DatePicker
                                label={startDateLabel}
                                value={startDate}
                                format="YYYY-MM-DD"
                                maxDate={endDate}
                                disableFuture
                                onChange={(date) => {
                                    if (date) {
                                        dispatch({ type: 'SET_START_DATE', payload: date });
                                        dispatch({ type: 'SET_START_ERROR', payload: false });
                                    }
                                }}
                                onError={(reason) => {
                                    dispatch({ type: 'SET_START_ERROR', payload: !!reason });
                                }}
                                slotProps={{
                                    textField: {
                                        size: 'small',
                                        error: state.startError,
                                        helperText: state.startError ? dateErrorTextLabel : '',
                                    },
                                }}
                            />

                            <DatePicker
                                label={endDateLabel}
                                value={endDate}
                                format="YYYY-MM-DD"
                                minDate={startDate}
                                disableFuture
                                onChange={(date) => {
                                    if (date) {
                                        dispatch({ type: 'SET_END_DATE', payload: date });
                                        dispatch({ type: 'SET_END_ERROR', payload: false });
                                    }
                                }}
                                onError={(reason) => {
                                    dispatch({ type: 'SET_END_ERROR', payload: !!reason });
                                }}
                                slotProps={{
                                    textField: {
                                        size: 'small',
                                        error: state.endError,
                                        helperText: state.endError ? dateErrorTextLabel : '',
                                    },
                                }}
                            />
                        </Container>
                    )}

                    <UpdateButton
                        variant='contained'
                        fullWidth
                        onClick={handleUpdate}
                        disabled={
                            period === 'custom' &&
                            (
                                state.startError ||
                                state.endError ||
                                startDate.isAfter(endDate)
                            )
                        }
                    >
                        {customDateUpdateLabel}
                    </UpdateButton>
                </DateMenu>
            </LocalizationProvider>
        );
    };

export default DateRangeSelectorDropdown;
