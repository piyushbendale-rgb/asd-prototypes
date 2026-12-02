import { useState } from 'react';
import moment from 'moment-timezone';
import { Feed } from '@/models/Feeds';
import { formatTimeWithZone } from '@/utils/date';
import Icons from '@/components/ui/common/elements/Icons';
import { FeedStreamingMode } from '@/enums/streaming-mode';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation, } from '@/store';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { AdobeCommerceFormatConfig } from '@/models/AdobeCommerceFormatConfig';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { dataSyncTimeSlots } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/constants';
import { CollapseButton, FieldBox, InputLabel, Section, SubSection, SubTitle, Title, TitleBox, Wrapper } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/styles/DataSyncSchedule.style';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: AdobeCommerceFormatConfig };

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
            errors.updateIntervalMinutes && touched.updateIntervalMinutes
        );

        if (hasSectionErrors && !isManuallyExpanded) {
            setManuallyExpanded(true);
        }

        return (
            <Section isDisabled={values.streamingMode === FeedStreamingMode.WEBHOOK}>
                <SubSection>
                    <TitleBox>
                        <Title>
                            {translations.adobeCommerce!.dataSyncLabel}
                            {
                                values.streamingMode === FeedStreamingMode.WEBHOOK
                                && <Tooltip
                                    title={translations.adobeCommerce!.disableFeatureTooltip}
                                    placement='top'
                                >
                                    <span><Icons.InfoOutlined /></span>
                                </Tooltip>
                            }
                        </Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            disabled={hasSectionErrors}
                            onClick={() => setManuallyExpanded(!isManuallyExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.adobeCommerce!.dataSyncDescription}
                    </SubTitle>
                </SubSection>
                <Wrapper isDisabled={values.streamingMode === FeedStreamingMode.WEBHOOK}>
                    {
                        isManuallyExpanded
                        && <>
                            <SubSection>
                                <FieldBox sx={{ gap: '16px' }}>
                                    <Box sx={{ width: '50%' }}>
                                        <InputLabel>
                                            {translations.adobeCommerce!.updateIntervalHours}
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
                                                    {translations.adobeCommerce?.[`dataSyncIntervalOptions-${option.value}`] || option.value}
                                                </MenuItem>
                                            ))}
                                        </StandardSelect>
                                    </Box>

                                    {values.updateIntervalMinutes >= 1440 &&
                                        <Box sx={{ width: '50%' }}>
                                            <InputLabel>
                                                {translations.adobeCommerce!.indexTimeSlot}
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
                                                    {translations.adobeCommerce!.indexTimeSlotSelectLabel}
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
                </Wrapper>
            </Section>
        );
    };

export default DataSyncSchedule;
