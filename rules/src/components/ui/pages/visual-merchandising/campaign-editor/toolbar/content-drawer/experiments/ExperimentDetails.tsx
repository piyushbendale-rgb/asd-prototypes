import dayjs from 'dayjs';
import { SelectChangeEvent } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import DateTimePicker from '@/components/ui/common/elements/input/DateTimePicker';
import { ErrorMessage, FastField, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { FormData } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/ToolbarContent';
import { DateTimeContainer, Section, SectionSubtitle, SectionTitle, FormControl, EndDateNote, TypoUntil } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/styles/ExperimentForm.style';

const ExperimentSection: React.FC<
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
        handleChange,
        setFieldTouched,
        setFieldValue,
        values,
        errors,
        touched,
    }
) => {
        const { experimentLiveState, previewCampaign } = useAppSelector((state: RootState) => state.campaignEditorState);
        const { translations } = useTranslation();

        return (
            <Section>
                <FormControl>
                    <label htmlFor='name'>{translations.campaignEditor!.experimentTitleLabel}</label>
                    <FastField
                        size="small"
                        as={TextField}
                        id='name'
                        name='name'
                        value={values.name}
                        onChange={handleChange}
                        disabled={['LIVE', 'EXPIRED'].includes(experimentLiveState)}
                        onKeyDown={() => setFieldTouched('name')}
                        placeholder={translations.campaignEditor!.experimentTitlePlaceholder}
                        fullWidth
                        variant='outlined'
                        data-automationtestid='form-title-textfield'
                        inputProps={{
                            autoComplete: 'off',
                        }}
                        error={
                            (errors?.name && touched?.name)
                            || false
                        }
                        helperText={<ErrorMessage name='name' />}
                    />
                </FormControl>

                <DateTimeContainer>
                    <SectionTitle>{translations.campaignEditor!.experimentScheduleTitle}</SectionTitle>
                    <SectionSubtitle>{translations.campaignEditor!.experimentScheduleSubTitle}</SectionSubtitle>
                    <LocalizationProvider
                        dateAdapter={AdapterDayjs}
                        localeText={{ okButtonLabel: translations.campaignEditor!.experimentScheduleOkayButtonText }}>
                        <DateTimePicker
                            name="startAt"
                            disabled={['LIVE', 'EXPIRED'].includes(experimentLiveState)}
                            minDateTime={dayjs().startOf('minute')}
                            slot={{
                                textField: {
                                    size: 'small',
                                    placeholder: translations.campaignEditor!.experimentSchedulePlaceholderText,
                                    helperText: <ErrorMessage name="startAt" />,
                                    error: (errors?.startAt && touched?.startAt)
                                        || false
                                },
                            }}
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
                                if (values.endAt) {
                                    setFieldTouched('endAt', true);
                                }
                            }}
                        />
                        <TypoUntil>{translations.campaignEditor!.scheduleCampaignUntil}</TypoUntil>
                        <DateTimePicker
                            name="endAt"
                            disabled={['EXPIRED'].includes(experimentLiveState) || previewCampaign}
                            minDateTime={dayjs().startOf('minute')}
                            slot={{
                                textField: {
                                    size: 'small',
                                    placeholder: translations.campaignEditor!.experimentSchedulePlaceholderText,
                                    helperText: <ErrorMessage name="endAt" />,
                                    error: (errors?.endAt && touched.endAt)
                                        || false

                                },
                            }}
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
                        {
                            ['LIVE'].includes(experimentLiveState)
                            && <EndDateNote>{translations.campaignEditor!.endDateNoteText}</EndDateNote>
                        }
                    </LocalizationProvider>
                </DateTimeContainer>
            </Section>
        );
    };

export default ExperimentSection;
