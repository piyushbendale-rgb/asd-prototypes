import { useState } from 'react';
import moment from 'moment-timezone';
import { Feed } from '@/models/Feeds';
import theme from '@/components/theme';
import { formatTimeWithZone } from '@/utils/date';
import { XMLFormatConfig } from '@/models/XMLFormatConfig';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { FormikHelpers, FormikValues, FormikTouched, FormikErrors, ErrorMessage } from 'formik';
import { dataSyncTimeSlots } from '@/components/ui/pages/data-connectors/data-sources/xml/constants';
import { Section, TitleBox, Title, SubSection, FieldBox, SubTitle, InputLabel, FieldBoxLabel, CollapseButton } from '@/components/ui/pages/data-connectors/data-sources/xml/styles/DataSyncSchedule.style';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: XMLFormatConfig } & { newUsername?: string, newPassword?: string };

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
                        <Title>{translations.xml!.dataSyncLabel}</Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            disabled={hasSectionErrors}
                            onClick={() => setManuallyExpanded(!isManuallyExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.xml!.dataSyncDescription}
                    </SubTitle>
                </SubSection>
                {
                    isManuallyExpanded
                    && <>
                        <SubSection>
                            <FieldBox sx={{ gap: '16px' }}>
                                <Box sx={{ width: '50%' }}>
                                    <InputLabel>
                                        {translations.xml!.updateIntervalHours}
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
                                                {translations.xml?.[`dataSyncIntervalOptions-${option.value}`] || option.value}
                                            </MenuItem>
                                        ))}
                                    </StandardSelect>
                                </Box>

                                {values.updateIntervalMinutes >= 1440 &&
                                    <Box sx={{ width: '50%' }}>
                                        <InputLabel>
                                            {translations.xml!.indexTimeSlot}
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
                                                {translations.xml!.indexTimeSlotSelectLabel}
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
                        <SubSection
                            shadow={true}
                            checked={values.triggerFeedUpdate}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='triggerFeedUpdate'
                                    name='triggerFeedUpdate'
                                    checked={values.triggerFeedUpdate}
                                    onChange={(e) => setFieldValue('triggerFeedUpdate', e.target.checked)}
                                />
                                <FieldBoxLabel>{translations.xml!.triggerFeedUpdateLabel} </FieldBoxLabel>
                            </FieldBox>
                            {values.triggerFeedUpdate
                                && <>
                                    <SubSection>
                                        <InputLabel>
                                            {translations.xml!.feedUpdateUrlLabel}
                                        </InputLabel>
                                        <TextField
                                            fullWidth
                                            size='small'
                                            id='updateUrl'
                                            name='updateUrl'
                                            variant='outlined'
                                            value={values.updateUrl}
                                            placeholder={translations.xml!.triggerFeedUpdatePlaceholder}
                                            onChange={(event) => setFieldValue('updateUrl', event.target.value)}
                                            error={(errors.updateUrl && touched.updateUrl) || false}
                                            sx={{
                                                '& .MuiInputBase-root': {
                                                    backgroundColor: theme.palette.primary.contrastText
                                                }
                                            }}
                                            helperText={<ErrorMessage name='updateUrl' />}
                                        />
                                    </SubSection>
                                </>
                            }
                        </SubSection>
                    </>
                }
            </Section>
        );
    };

export default DataSyncSchedule;
