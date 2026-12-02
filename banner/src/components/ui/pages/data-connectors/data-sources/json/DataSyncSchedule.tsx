import { useState } from 'react';
import moment from 'moment-timezone';
import { Feed } from '@/models/Feeds';
import { formatTimeWithZone } from '@/utils/date';
import Box from '@/components/ui/common/elements/layout/Box';
import { JSONFormatConfig } from '@/models/JSONFormatConfig';
import { RootState, useAppSelector, useTranslation, } from '@/store';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { dataSyncTimeSlots } from '@/components/ui/pages/data-connectors/data-sources/json/constants';
import { CollapseButton, FieldBox, InputLabel, Section, SubSection, SubTitle, Title, TitleBox } from '@/components/ui/pages/data-connectors/data-sources/json/styles/DataSyncSchedule.style';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: JSONFormatConfig } & { newUsername?: string, newPassword?: string };

const DataSyncSchedule: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'],
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'],
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        values: FormikValues
    }
> = (
    {
        setFieldValue,
        errors,
        touched,
        values,
    }
) => {
        const { isSiteIndexedAlready, scheduleInfo } = useAppSelector((state: RootState) => state.feedsState);
        const { currentUser } = useAppSelector((state: RootState) => state.usersState);
        const userTimeZone = currentUser?.timezoneIdentifier || moment.tz.guess();
        const { translations } = useTranslation();
        const [isManuallyExpanded, setManuallyExpanded] = useState(!isSiteIndexedAlready);

        const hasSectionErrors = Boolean(
            (errors.updateIntervalMinutes && touched.updateIntervalMinutes)
            || (errors.updateUrl && touched.updateUrl)
        );

        if (hasSectionErrors && !isManuallyExpanded) {
            setManuallyExpanded(true);
        }

        return (
            <Section>
                <SubSection>
                    <TitleBox>
                        <Title>{translations.json!.dataSyncLabel}</Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            disabled={hasSectionErrors}
                            onClick={() => setManuallyExpanded(!isManuallyExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.json!.dataSyncDescription}
                    </SubTitle>
                </SubSection>
                {
                    isManuallyExpanded
                    && <>
                        <SubSection>
                            <FieldBox sx={{ gap: '16px' }}>
                                <Box sx={{ width: '50%' }}>
                                    <InputLabel>
                                        {translations.json!.updateIntervalHours}
                                        <span> *</span>
                                    </InputLabel>
                                    <StandardSelect
                                        fullWidth
                                        size='small'
                                        displayEmpty
                                        variant='outlined'
                                        name='updateIntervalMinutes'
                                        value={values.updateIntervalMinutes}
                                        error={touched.updateIntervalMinutes && Boolean(errors?.updateIntervalMinutes ?? false)}
                                        onChange={(event: any) => setFieldValue('updateIntervalMinutes', event.target.value)}
                                        helperText={<ErrorMessage name='updateIntervalMinutes' />}
                                    >
                                        {scheduleInfo.map((option, index: number) => (
                                            <MenuItem key={index} value={option.value}>
                                                {translations.json?.[`dataSyncIntervalOptions-${option.value}`] || option.value}
                                            </MenuItem>
                                        ))}
                                    </StandardSelect>
                                </Box>

                                {values.updateIntervalMinutes >= 1440 &&
                                    <Box sx={{ width: '50%' }}>
                                        <InputLabel>
                                            {translations.json!.indexTimeSlot}
                                        </InputLabel>
                                        <StandardSelect
                                            fullWidth
                                            size='small'
                                            displayEmpty
                                            variant='outlined'
                                            name='indexTimeSlot'
                                            value={values.indexTimeSlot}
                                            error={touched.indexTimeSlot && Boolean(errors?.indexTimeSlot ?? false)}
                                            onChange={(event: any) => setFieldValue('indexTimeSlot', event.target.value)}
                                        >
                                            <MenuItem key={''} value={''}>
                                                {translations.json!.indexTimeSlotSelectLabel}
                                            </MenuItem>
                                            {dataSyncTimeSlots.map((utcKey: string) => {
                                                const [h, m, s] = utcKey.split(':').map(Number);
                                                const localTime = moment.utc().set({ hour: h, minute: m, second: s }).tz(userTimeZone);
                                                return (
                                                    <MenuItem key={utcKey} value={utcKey}>
                                                        {formatTimeWithZone(localTime)}
                                                    </MenuItem>
                                                );
                                            })}
                                        </StandardSelect>
                                    </Box>
                                }
                            </FieldBox>
                        </SubSection>
                    </>
                }
            </Section>
        );
    };

export default DataSyncSchedule;
