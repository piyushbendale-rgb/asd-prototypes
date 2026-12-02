// PROTOTYPE: new — the Generator Settings controls (reference: generator-settings-split.html): a whole-number
// box with its unit, a slider on the field's own range, and the line under each field that shows the error,
// or "Changed · default X · Reset" when the value differs from the console's GeneratorSettingDefault.
import React from 'react';
import get from 'lodash/get';
import { useFormikContext } from 'formik';
import InputAdornment from '@mui/material/InputAdornment';
import ErrorOutline from '@mui/icons-material/ErrorOutline';
import TextField from '@/components/ui/common/elements/input/TextField';
import ContinuousSlider from '@/components/ui/common/elements/input/Slider/ContinuousSlider';
import { useTranslation } from '@/store';
import { FormData, GeneratorSettingDefault } from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/GeneratorForm';
import { Message, NumberBox, ResetLink, SliderBox, Ticks } from '@/components/ui/pages/personalization-settings/generator-settings/styles/Index.style';

export type NumberSpec = {
    name: string;
    // The console's field name, used as the accessible name and shown in small type.
    label: string;
    min: number;
    max: number;
    unit?: string;
    // Fields stored as numbers (searchWeeks, numTopSearches) keep '' while empty, as in the console.
    numeric?: boolean;
};

export const automationId = (name: string) => `form-${name.replace(/\./g, '-')}`;
export const defaultOf = (name: string) => get(GeneratorSettingDefault, name) as string | number;
export const formatNumber = (value: number | string) => Number(value).toLocaleString('en-US');

export const useSettingField = (name: string) => {
    const { values, errors, touched, setFieldValue, setFieldTouched } = useFormikContext<FormData>();
    const value = get(values, name) as string | number;
    const error = get(touched, name) ? (get(errors, name) as string | undefined) : undefined;
    return { value, error, setFieldValue, setFieldTouched };
};

// A number the previews can draw while the field is mid-edit: the default until the value is valid.
export const useSafeNumber = ({ name, min, max }: Pick<NumberSpec, 'name' | 'min' | 'max'>) => {
    const { value } = useSettingField(name);
    const n = Number(value);
    if (value === '' || !Number.isFinite(n) || n < min || n > max) return min === 0 && value === '' ? 0 : Number(defaultOf(name));
    return Math.floor(n);
};

const toStored = (spec: NumberSpec, raw: string | number) => (spec.numeric && raw !== '' ? Number(raw) : String(raw));

export const NumberInput: React.FC<NumberSpec & { id?: string; describedBy?: string; disabled?: boolean }> = (spec) => {
    const { name, label, min, max, unit, id = name, describedBy, disabled } = spec;
    const { value, error, setFieldValue, setFieldTouched } = useSettingField(name);

    return (
        <NumberBox>
            <TextField
                id={id}
                name={name}
                size='small'
                type='number'
                variant='outlined'
                value={value}
                error={!!error}
                disabled={disabled}
                inputProps={{ min, max, step: 1, inputMode: 'numeric', 'aria-label': label, 'aria-describedby': describedBy }}
                data-automationtestid={automationId(name)}
                InputProps={unit ? { endAdornment: <InputAdornment position='end'>{unit}</InputAdornment> } : undefined}
                onChange={(event) => setFieldValue(name, toStored(spec, event.target.value))}
                onBlur={async (event) => {
                    // Validate on blur; a valid number is floored to a whole number, as the console does.
                    const raw = event.target.value;
                    if (raw !== '' && +raw >= min && +raw <= max) await setFieldValue(name, toStored(spec, Math.floor(+raw)));
                    setFieldTouched(name, true);
                }}
            />
        </NumberBox>
    );
};

export const RangeSlider: React.FC<NumberSpec & { id: string; tickOff?: boolean }> = (spec) => {
    const { name, label, min, max, unit, id } = spec;
    const { translations } = useTranslation();
    const t = translations.personalizationGeneratorSettings!;
    const { setFieldValue } = useSettingField(name);
    const value = useSafeNumber(spec);
    const fallback = Number(defaultOf(name));
    const percent = (n: number) => ((n - min) / (max - min)) * 100;

    return (
        <SliderBox>
            <ContinuousSlider
                id={id}
                min={min}
                max={max}
                step={1}
                value={value}
                aria-label={label}
                getAriaValueText={(n) => `${formatNumber(n)} ${unit ?? ''}`.trim()}
                data-automationtestid={`${automationId(name)}-slider`}
                onChange={(_event, next) => setFieldValue(name, toStored(spec, next as number))}
            />
            <Ticks aria-hidden='true'>
                <span style={{ left: 0 }}>{min === 0 ? t.tickOff : formatNumber(min)}</span>
                <span className='default' style={{ left: `${percent(fallback)}%` }}>{t.tickDefault.replace('__value__', formatNumber(fallback))}</span>
                <span style={{ left: '100%' }}>{formatNumber(max)} {unit}</span>
            </Ticks>
        </SliderBox>
    );
};

// The error, or "Changed · default X · Reset" once the value differs from the default.
export const FieldMessage: React.FC<{ name: string; id?: string; label: string; defaultText: string; className?: string; numeric?: boolean }> = ({
    name, id, label, defaultText, className = 'message', numeric,
}) => {
    const { translations } = useTranslation();
    const t = translations.personalizationGeneratorSettings!;
    const { value, error, setFieldValue, setFieldTouched } = useSettingField(name);
    const fallback = defaultOf(name);
    const changed = String(value) !== String(fallback);

    if (error) {
        return (
            <Message id={id} className={className} error role='alert'>
                <ErrorOutline sx={{ fontSize: '14px', alignSelf: 'center' }} />{error}
            </Message>
        );
    }
    if (!changed) return null;
    return (
        <Message id={id} className={className}>
            <span className='changed'>{t.changed}</span>
            <span className='default'>{t.defaultValue.replace('__value__', defaultText)}</span>
            <ResetLink
                type='button'
                aria-label={t.resetLabel.replace('__field__', label)}
                data-automationtestid={`${automationId(name)}-reset`}
                onClick={async () => {
                    await setFieldValue(name, numeric ? Number(fallback) : fallback);
                    setFieldTouched(name, false);
                }}
            >
                {t.reset}
            </ResetLink>
        </Message>
    );
};
