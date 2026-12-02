import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import Box from '@/components/ui/common/elements/layout/Box';
import { JSONFormatConfig } from '@/models/JSONFormatConfig';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import { FormikHelpers, FormikValues, FormikTouched, FormikErrors, ErrorMessage } from 'formik';
import { Section, TitleBox, Title, SubSection, SubTitle, InputLabel, CollapseButton, FieldBox } from '@/components/ui/pages/data-connectors/data-sources/json/styles/DataFeedConfiguration.style';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: JSONFormatConfig } & { newUsername?: string, newPassword?: string };

const DataFeedConfiguration: React.FC<
    {
        values: FormikValues;
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
    }
> = (
    {
        values,
        errors,
        touched,
        setFieldValue,
    }
) => {

        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const { translations } = useTranslation();
        const [isManuallyExpanded, setManuallyExpanded] = useState(!isSiteIndexedAlready);

        const hasSectionErrors = Boolean(
            errors.url && touched.url
        );

        if (hasSectionErrors && !isManuallyExpanded) {
            setManuallyExpanded(true);
        }

        return (
            <Section>
                <SubSection>
                    <TitleBox>
                        <Title>{translations.json!.dataFeedConfigurationLabel}</Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            disabled={hasSectionErrors}
                            onClick={() => setManuallyExpanded(!isManuallyExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.json!.dataFeedConfigurationDescription}
                    </SubTitle>
                </SubSection>

                {
                    isManuallyExpanded
                    && <>
                        <SubSection>
                            <InputLabel>
                                {translations.json!.urlLabel}
                                <span> *</span>
                            </InputLabel>
                            <TextField
                                id='url'
                                fullWidth
                                name='url'
                                size='small'
                                variant='outlined'
                                value={values.url}
                                helperText={<ErrorMessage name='url' />}
                                error={(errors.url && touched.url) || false}
                                onChange={(event) => setFieldValue('url', event.target.value)}
                            />
                        </SubSection>
                        <FieldBox>
                            <Box sx={{ width: '50%' }}>
                                <SubSection>
                                    <InputLabel>
                                        {translations.json!.usernameLabel}
                                    </InputLabel>
                                    <TextField
                                        fullWidth
                                        size='small'
                                        id='newUsername'
                                        name='newUsername'
                                        variant='outlined'
                                        autoComplete='off'
                                        value={values.newUsername}
                                        helperText={<ErrorMessage name='newUsername' />}
                                        error={(errors.newUsername && touched.newUsername) || false}
                                        onChange={(event) => setFieldValue('newUsername', event.target.value)}
                                    />
                                </SubSection>
                            </Box>

                            <Box sx={{ width: '50%' }}>
                                <SubSection>
                                    <InputLabel>
                                        {translations.json!.passwordLabel}
                                    </InputLabel>
                                    <TextField
                                        fullWidth
                                        size='small'
                                        id='newPassword'
                                        type='text'
                                        name='newPassword'
                                        variant='outlined'
                                        autoComplete='off'
                                        sx={{
                                            '& input': {
                                                WebkitTextSecurity: 'disc',
                                            },
                                        }}
                                        value={values.newPassword}
                                        onChange={(event) => setFieldValue('newPassword', event.target.value)}
                                        error={(errors.newPassword && touched.newPassword) || false}
                                        helperText={<ErrorMessage name='newPassword' />}
                                    />
                                </SubSection>
                            </Box>
                        </FieldBox>
                    </>
                }
            </Section>
        );
    };

export default DataFeedConfiguration;
