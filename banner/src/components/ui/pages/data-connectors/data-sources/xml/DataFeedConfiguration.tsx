import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import { XMLFormatConfig } from '@/models/XMLFormatConfig';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import { FormikHelpers, FormikValues, FormikTouched, FormikErrors, ErrorMessage } from 'formik';
import { Section, TitleBox, Title, SubSection, SubTitle, InputLabel, CollapseButton, FieldBox } from '@/components/ui/pages/data-connectors/data-sources/xml/styles/DataFeedConfiguration.style';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: XMLFormatConfig } & { newUsername?: string, newPassword?: string };

const DataFeedConfiguration: React.FC<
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
        values
    }
) => {

        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const [isManuallyExpanded, setManuallyExpanded] = useState(!isSiteIndexedAlready);

        const hasSectionErrors = Boolean(
            (errors.url && touched.url)
        );

        if (hasSectionErrors && !isManuallyExpanded) {
            setManuallyExpanded(true);
        }

        const { translations } = useTranslation();

        return (
            <Section>
                <SubSection>
                    <TitleBox>
                        <Title>{translations.xml!.dataFeedConfigurationLabel}</Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            disabled={hasSectionErrors}
                            onClick={() => setManuallyExpanded(!isManuallyExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.xml!.dataFeedConfigurationDescription}
                    </SubTitle>
                </SubSection>

                {
                    isManuallyExpanded
                    && <>
                        <SubSection>
                            <InputLabel>
                                {translations.xml!.urlLabel}
                                <span> *</span>
                            </InputLabel>
                            <TextField
                                fullWidth
                                size='small'
                                id='url'
                                name='url'
                                variant='outlined'
                                value={values.url}
                                onChange={(event) => setFieldValue('url', event.target.value)}
                                error={(errors.url && touched.url) || false}
                                helperText={<ErrorMessage name='url' />}
                            />
                        </SubSection>
                        <FieldBox>
                            <Box sx={{ width: '50%' }}>
                                <SubSection>
                                    <InputLabel>
                                        {translations.xml!.usernameLabel}
                                    </InputLabel>
                                    <TextField
                                        fullWidth
                                        size='small'
                                        id='newUsername'
                                        name='newUsername'
                                        variant='outlined'
                                        autoComplete='off'
                                        value={values.newUsername}
                                        onChange={(event) => setFieldValue('newUsername', event.target.value)}
                                        error={(errors.newUsername && touched.newUsername) || false}
                                        helperText={<ErrorMessage name='newUsername' />}
                                    />
                                </SubSection>
                            </Box>

                            <Box sx={{ width: '50%' }}><SubSection>
                                <InputLabel>
                                    {translations.xml!.passwordLabel}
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
                            </SubSection></Box>

                        </FieldBox>
                    </>
                }
            </Section>
        );
    };

export default DataFeedConfiguration;
