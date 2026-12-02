import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import Box from '@/components/ui/common/elements/layout/Box';
import { FeedDeltaOptions } from '@/models/FeedDeltaOptions';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import { BigCommerceFormatConfig } from '@/models/BigCommerceFormatConfig';
import { FormikHelpers, FormikValues, FormikTouched, FormikErrors, ErrorMessage } from 'formik';
import { FieldBox, Section, TitleBox, Title, SubSection, SubTitle, InputLabel, CollapseButton } from '@/components/ui/pages/data-connectors/data-sources/big-commerce/styles/StoreInfo.style';

type FormData = Omit<Feed, 'formatConfig'> & {
    formatConfig: BigCommerceFormatConfig & {
        metaFieldNamespaceKeyWhitelistArr: Array<{ key: string, namespace: string }>,
        variantMetaFieldNamespaceKeyWhitelistArr: Array<{ key: string, namespace: string }>
    } & Omit<FeedDeltaOptions, 'id'>
} & { newUsername?: string, newPassword?: string };

const StoreInfo: React.FC<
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
        setFieldTouched,
        errors,
        touched,
        values
    }
) => {

        const { translations } = useTranslation();
        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const [isManuallyExpanded, setManuallyExpanded] = useState(!isSiteIndexedAlready);

        const hasSectionErrors = Boolean(
            (errors.url && touched.url)
            || (errors.newUsername && touched.newUsername)
            || (errors.newPassword && touched.newPassword)
            || (errors.formatConfig?.storeBaseUrl && touched.formatConfig?.storeBaseUrl)
        );

        if (hasSectionErrors && !isManuallyExpanded) {
            setManuallyExpanded(true);
        }

        return (
            <Section>
                <SubSection>
                    <TitleBox>
                        <Title>{translations.bigCommerce!.storeInfoLabel}</Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            disabled={hasSectionErrors}
                            onClick={() => setManuallyExpanded(!isManuallyExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.bigCommerce!.storeInfoDescription}
                    </SubTitle>
                </SubSection>

                {
                    isManuallyExpanded
                    && <>
                        <SubSection>
                            <InputLabel>
                                {translations.bigCommerce!.username}
                                <span> *</span>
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

                        <FieldBox>
                            <Box sx={{ width: '50%' }}>
                                <SubSection>
                                    <InputLabel>
                                        {translations.bigCommerce!.url}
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

                            </Box>

                            <Box sx={{ width: '50%' }}>
                                <SubSection>
                                    <InputLabel>
                                        {translations.bigCommerce!.password}
                                        <span> *</span>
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
                        <SubSection>
                            <InputLabel>
                                {translations.bigCommerce!.storeBaseURLInputLabel}
                                <span> *</span>
                            </InputLabel>
                            <TextField
                                fullWidth
                                size='small'
                                id='formatConfig.storeBaseUrl'
                                name='formatConfig.storeBaseUrl'
                                variant='outlined'
                                placeholder={translations.bigCommerce!.storeBaseURLPlaceholder}
                                value={values.formatConfig.storeBaseUrl || ''}
                                onChange={(event) => setFieldValue('formatConfig.storeBaseUrl', event.target.value)}
                                onBlur={() => setFieldTouched('formatConfig.storeBaseUrl')}
                                error={(errors.formatConfig?.storeBaseUrl && touched.formatConfig?.storeBaseUrl) || false}
                                helperText={<ErrorMessage name='formatConfig.storeBaseUrl' />}
                            />
                        </SubSection>
                    </>
                }
            </Section>
        );
    };

export default StoreInfo;
