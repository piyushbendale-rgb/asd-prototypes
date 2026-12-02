import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import Icons from '@/components/ui/common/elements/Icons';
import { CSVFormatConfig } from '@/models/CSVFormatConfig';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import FormControl from '@/components/ui/common/elements/form/FormControl';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { feedType } from '@/components/ui/pages/data-connectors/data-sources/csv/constants';
import { FormikHelpers, FormikValues, FormikTouched, FormikErrors, ErrorMessage } from 'formik';
import VariantSettings from '@/components/ui/pages/data-connectors/data-sources/csv/VariantSettings';
import MinimumSyncPercentage from '@/components/ui/pages/data-connectors/data-sources/csv/MinimumSyncPercentage';
import { Section, TitleBox, Title, CollapseButton, SubTitle, SubSection, InputLabel } from '@/components/ui/pages/data-connectors/data-sources/csv/styles/AdminSettings.style';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: CSVFormatConfig } & { newUsername?: string, newPassword?: string };

const AdminSettings: React.FC<
    {
        values: FormikValues;
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
        initialValues: FormikValues;
    }
> = (
    {
        values,
        errors,
        touched,
        setFieldValue,
        initialValues,
    }
) => {

        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const { translations } = useTranslation();
        const [isManuallyExpanded, setManuallyExpanded] = useState(!isSiteIndexedAlready);

        const hasSectionErrors = Boolean(
            errors.allowedIndexRetryCount && touched.allowedIndexRetryCount
        );

        if (hasSectionErrors && !isManuallyExpanded) {
            setManuallyExpanded(true);
        }

        return (
            <Section>
                <SubSection>
                    <TitleBox>
                        <Title>{translations.csv!.adminSettingsLabel}</Title>
                        <Icons.LockOutlined style={{ color: '#BF360C' }} /> {/*TODO: color not in palette */}
                        <CollapseButton
                            icon={'CompressOutlined'}
                            disabled={hasSectionErrors}
                            onClick={() => setManuallyExpanded(!isManuallyExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.csv!.adminSettingsDescription}
                    </SubTitle>
                </SubSection>

                {
                    isManuallyExpanded
                    && <>
                        <SubSection>
                            <InputLabel>
                                {translations.csv!.selectFeedTypeLabel}
                            </InputLabel>
                            <FormControl sx={{ width: '60%' }}>
                                <StandardSelect
                                    size='small'
                                    displayEmpty
                                    variant='outlined'
                                    fullWidth
                                    name='name'
                                    value={values.name}
                                    error={touched.name && Boolean(errors?.name ?? false)}
                                    onChange={(event: any) => setFieldValue('name', event.target.value)}
                                >
                                    {Object.keys(feedType).map((type: string, index: number) => (
                                        <MenuItem key={index} value={type}>
                                            {feedType[type]}
                                        </MenuItem>
                                    ))}
                                </StandardSelect>
                            </FormControl>
                        </SubSection>

                        <SubSection shadow={true}>
                            <SubSection sx={{ m: '8px' }}>
                                <InputLabel>
                                    {translations.csv!.minimumSyncPercentage}
                                </InputLabel>
                                <MinimumSyncPercentage />
                            </SubSection>
                        </SubSection>

                        <SubSection shadow={true}>
                            <SubSection sx={{ margin: '8px' }}>
                                <TitleBox>
                                    <Title>{translations.csv!.indexErrorLimitsLabel}</Title>
                                </TitleBox>
                                <Box>
                                    <InputLabel>
                                        {translations.csv!.maximumRetryAttempts}
                                    </InputLabel>
                                    <FormControl sx={{ width: '387px' }}>
                                        <TextField
                                            size='small'
                                            id='allowedIndexRetryCount'
                                            name='allowedIndexRetryCount'
                                            variant='outlined'
                                            value={values.allowedIndexRetryCount}
                                            onBlur={(event) => {
                                                if (Number(event.target.value) < 5) {
                                                    setFieldValue('allowedIndexRetryCount', 5);
                                                }
                                            }}
                                            onChange={(event) => setFieldValue('allowedIndexRetryCount', event.target.value)}
                                            error={(errors?.['allowedIndexRetryCount'] && touched?.['allowedIndexRetryCount']) || false}
                                            helperText={<ErrorMessage name='allowedIndexRetryCount' />}
                                        />
                                        <InputLabel>
                                            {translations.csv!.retryAttemptsLabel}
                                        </InputLabel>
                                    </FormControl>
                                </Box>
                            </SubSection>
                        </SubSection>

                        <VariantSettings
                            errors={errors}
                            touched={touched}
                            values={values}
                            initialValues={initialValues}
                            setFieldValue={setFieldValue}
                        />
                    </>
                }
            </Section>
        );
    };

export default AdminSettings;
