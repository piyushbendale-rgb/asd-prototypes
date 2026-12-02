import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import React, { useState } from 'react';
import { Campaign } from '@/models/Campaign';
import { SelectChangeEvent } from '@mui/material';
import Link from '@/components/ui/common/link/Index';
import { LocalizationProvider } from '@mui/x-date-pickers';
import Box from '@/components/ui/common/elements/layout/Box';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import DateTimePicker from '@/components/ui/common/elements/input/DateTimePicker';
import StaticErrorMessage from '@/components/ui/common/static-error-message/Index';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { DateTimeContainer, Section, SectionHead, NoteBox } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/styles/CampaignSchedule.style';

dayjs.extend(utc);
type FormData = Pick<Campaign, 'startAt' | 'endAt' | 'id'>;

const CampaignSchedule: React.FC<
    {
        handleChange: (_event: SelectChangeEvent<number>) => void;
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        values: FormikValues;
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
    }
> = (
    {
        setFieldTouched,
        setFieldValue,
        values,
        errors,
        touched
    }
) => {
        const { translations } = useTranslation();
        const { campaignConflicts } = useAppSelector((state: RootState) => state.campaignEditorState);
        const [openPicker, setOpenPicker] = useState<'startAt' | 'endAt' | null>(null);

        return (
            <Box>
                <Section>
                    <SectionHead>
                        <Typography>{translations.campaignEditor!.scheduleCampaign}</Typography>
                        <Typography>{translations.campaignEditor!.scheduleCampaignActiveFromLabel}</Typography>
                    </SectionHead>
                    {
                        campaignConflicts.conflict
                        && <NoteBox>
                            <Typography>
                                <ReplaceStringKeyword
                                    inputText={translations.campaignEditor!.campaignScheduleConflictError}
                                    searchText='__campaignName__'>
                                    <Link
                                        href={`/visual-merchandising/campaigns?edit=${campaignConflicts?.conflictErrors?.[0]?.existingCampaignID
                                            ?? campaignConflicts?.globalCampaignConflict?.existingCampaignID}`}
                                        target='_blank'
                                        label={
                                            campaignConflicts?.conflictErrors?.[0]?.existingCampaignName
                                            || campaignConflicts?.globalCampaignConflict?.existingCampaignName
                                        }
                                        showUnderline={true}
                                    />
                                </ReplaceStringKeyword>
                            </Typography>
                        </NoteBox>
                    }
                    <ClickAwayListener
                        mouseEvent='onMouseDown'
                        onClickAway={() => setOpenPicker(null)}
                    >
                        <DateTimeContainer>
                            <LocalizationProvider
                                dateAdapter={AdapterDayjs}
                                localeText={{ okButtonLabel: translations.campaignEditor!.scheduleDateTimeUpdateLabel }}>
                                <DateTimePicker
                                    name='startAt'
                                    open={openPicker === 'startAt'}
                                    onOpen={() => setOpenPicker('startAt')}
                                    onClose={() => setOpenPicker(null)}
                                    minDateTime={dayjs().startOf('minute')}
                                    slot={{
                                        textField: {
                                            size: 'small',
                                            placeholder: translations.campaignEditor!.scheduleDateTimeNowPlaceholder,
                                            error: (errors?.startAt && touched?.startAt) ||
                                                false,
                                            helperText: campaignConflicts.conflict
                                                ? <StaticErrorMessage errorMessage={translations.campaignEditor!.scheduleConflictErrorMessageStartDate} />
                                                : <ErrorMessage name='startAt' />,
                                        },
                                    }}
                                    // To show on UI conversion UTC to local
                                    value={values.startAt ? dayjs(values.startAt).local() : null}
                                    onChange={async (value) => {
                                        // To pass to backend local to UTC
                                        const now = dayjs(); // current local time
                                        const selectedLocal = value?.local();

                                        const updateDateTime =
                                            selectedLocal?.isBefore(now, 'minute')
                                                ? selectedLocal?.
                                                    hour(now.hour())
                                                    .minute(now.minute())
                                                    .second(now.second())
                                                : selectedLocal;
                                        await setFieldValue('startAt', updateDateTime ? updateDateTime.utc().format() : null);
                                        setFieldTouched('startAt', true);
                                    }}
                                />
                                <Typography>{translations.campaignEditor!.scheduleCampaignUntil}</Typography>
                                <DateTimePicker
                                    name='endAt'
                                    open={openPicker === 'endAt'}
                                    onOpen={() => setOpenPicker('endAt')}
                                    onClose={() => setOpenPicker(null)}
                                    minDateTime={dayjs().startOf('minute')}
                                    slot={{
                                        textField: {
                                            size: 'small',
                                            placeholder: translations.campaignEditor!.scheduleDateTimeForeverPlaceholder,
                                            error: (errors?.endAt && touched?.endAt) ||
                                                false,
                                            helperText: campaignConflicts.conflict
                                                ? <StaticErrorMessage errorMessage={translations.campaignEditor!.scheduleConflictErrorMessageEndDate} />
                                                : <ErrorMessage name='endAt' />,
                                        },
                                    }}
                                    // To show on UI conversion UTC to local
                                    value={values.endAt ? dayjs(values.endAt).local() : null}
                                    onChange={async (value) => {
                                        // To pass to backend local to UTC
                                        const now = dayjs(); // current local time
                                        const selectedLocal = value?.local();

                                        const updateDateTime =
                                            selectedLocal?.isBefore(now, 'minute')
                                                ? selectedLocal?.
                                                    hour(now.hour())
                                                    .minute(now.minute())
                                                    .second(now.second())
                                                : selectedLocal;
                                        await setFieldValue('endAt', updateDateTime ? updateDateTime.utc().format() : null);
                                        setFieldTouched('endAt', true);
                                    }}
                                />
                            </LocalizationProvider>
                        </DateTimeContainer>
                    </ClickAwayListener>
                </Section>
            </Box >
        );
    };

export default CampaignSchedule;
