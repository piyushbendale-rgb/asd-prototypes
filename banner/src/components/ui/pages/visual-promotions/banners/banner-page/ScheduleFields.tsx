import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import React, { useState } from 'react';
import { getIn } from 'formik';
import { useTranslation } from '@/store';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Typography from '@/components/ui/common/elements/layout/Typography';
import DateTimePicker from '@/components/ui/common/elements/input/DateTimePicker';
import { SectionProps } from '@/components/ui/pages/visual-promotions/banners/banner-page/types';
import { FormControl, Section, SectionHead } from '@/components/ui/pages/visual-promotions/banners/styles/BannerForm.style';
import { ScheduleRow } from '@/components/ui/pages/visual-promotions/banners/banner-page/styles/BannerPage.style';

dayjs.extend(utc);

// When the banner can show, last in the Details step and optional: the campaign editor's Now-until-Forever
// pickers. Both empty means always.
const ScheduleFields: React.FC<SectionProps> = ({ values, errors, setFieldValue, setFieldTouched }) => {
    const { translations } = useTranslation();
    const t = translations.banners!;
    const [openPicker, setOpenPicker] = useState<'startAt' | 'endAt' | null>(null);
    const endError = getIn(errors, 'endAt');

    const pickerChange = (field: 'startAt' | 'endAt') => async (value: dayjs.Dayjs | null) => {
        await setFieldValue(field, value ? value.utc().format() : null);
        setFieldTouched(field, true);
    };

    return (
        <Section>
            <SectionHead sx={{ mb: '12px' }}>
                <Typography>{`${t.formScheduleTitle} ${t.stepOptionalLabel}`}</Typography>
                <Typography>{t.formScheduleSubtitle}</Typography>
            </SectionHead>
            <ClickAwayListener mouseEvent='onMouseDown' onClickAway={() => setOpenPicker(null)}>
                <ScheduleRow>
                    <LocalizationProvider
                        dateAdapter={AdapterDayjs}
                        localeText={{ okButtonLabel: t.formScheduleUpdateLabel }}
                    >
                        <FormControl>
                            <label>{t.formScheduleStartLabel}</label>
                            <DateTimePicker
                                name='startAt'
                                open={openPicker === 'startAt'}
                                onOpen={() => setOpenPicker('startAt')}
                                onClose={() => setOpenPicker(null)}
                                slot={{
                                    textField: {
                                        size: 'small',
                                        placeholder: t.formScheduleNowPlaceholder,
                                        inputProps: { 'data-automationtestid': 'form-startat-picker' },
                                    },
                                }}
                                value={values.startAt ? dayjs(values.startAt).local() : null}
                                onChange={pickerChange('startAt')}
                            />
                        </FormControl>
                        <FormControl>
                            <label>{t.formScheduleEndLabel}</label>
                            <DateTimePicker
                                name='endAt'
                                open={openPicker === 'endAt'}
                                onOpen={() => setOpenPicker('endAt')}
                                onClose={() => setOpenPicker(null)}
                                slot={{
                                    textField: {
                                        size: 'small',
                                        placeholder: t.formScheduleForeverPlaceholder,
                                        error: Boolean(endError),
                                        helperText: endError,
                                        inputProps: { 'data-automationtestid': 'form-endat-picker' },
                                    },
                                }}
                                value={values.endAt ? dayjs(values.endAt).local() : null}
                                onChange={pickerChange('endAt')}
                            />
                        </FormControl>
                    </LocalizationProvider>
                </ScheduleRow>
            </ClickAwayListener>
        </Section>
    );
};

export default ScheduleFields;
