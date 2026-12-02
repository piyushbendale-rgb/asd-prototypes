import { Feed } from '@/models/Feeds';
import { Form, Formik } from 'formik';
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { updateFeedAction } from '@/store/feeds/action';
import { FeedFormatType } from '@/enums/feed-format-type';
import { unserializePHPObj } from '@/utils/php-serialize';
import Box from '@/components/ui/common/elements/layout/Box';
import { setSelectedWebsiteAction } from '@/store/websites/action';
import { VersionStatus } from '@/enums/adobe-commerce-version-status';
import { InstallSteps } from '@/enums/adobe-commerceapp-installation-steps';
import { AdobeCommerceFormatConfig } from '@/models/AdobeCommerceFormatConfig';
import { RootState, useAppDispatch, useAppSelector, useFeeds, useTranslation } from '@/store';
import Error from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/app-installation/Error';
import { getAdobeCommerceAccessToken, confirmAdobeCommerceActivation } from '@/services/api/adobe-commerce-etl';
import Success from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/app-installation/Success';
import ChooseWebsite from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/app-installation/ChooseWebsite';
import ConnectionExists from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/app-installation/ConnectionExists';
import { validationSchema } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/app-installation/validation-schema';
import { Container } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/app-installation/styles/AppInstallationForm.style';

type FormData = { website: string, id: string, feed: Feed };

const AppInstallationForm: React.FC<
    {
        setInstallStep: (_installStep: InstallSteps) => void;
        installStep: InstallSteps | null
    }
> = (
    {
        setInstallStep,
        installStep
    }
) => {
        const { selectedWebsite } = useAppSelector((state: RootState) => state.websitesState);
        const firstFeed = useFeeds().firstFeed;
        const { translations } = useTranslation();
        const [isSaving, setIsSaving] = useState(false);
        const appDispatch = useAppDispatch();
        const router = useRouter();
        const { oauth_consumer_key, success_call_back } = router.query;

        const handleSubmit = async (formData: FormData) => {
            try {
                setIsSaving(true);

                const { feed, id } = formData;
                const siteId = id.toString().split(' | ')[1];

                const validateConsumerKey = await confirmAdobeCommerceActivation({
                    siteId: siteId,
                    oauth_consumer_key: oauth_consumer_key as string
                });

                if (!validateConsumerKey) {
                    setInstallStep(InstallSteps.ERROR);
                    return;
                }
                else if (
                    feed.username !== ''
                    && installStep !== InstallSteps.EXIST
                ) {
                    setInstallStep(InstallSteps.EXIST);
                    return;
                }

                const response = await getAdobeCommerceAccessToken({
                    siteId: siteId,
                    oauth_consumer_key: oauth_consumer_key as string,
                    success_callback: success_call_back as string
                });

                const parsedConfig: AdobeCommerceFormatConfig = unserializePHPObj(feed.formatConfig ?? '');

                const updatedFeed: Feed = {
                    ...feed,
                    format: FeedFormatType.ADOBE_COMMERCE,
                    formatConfig: JSON.stringify({
                        ...parsedConfig,
                        extensionMagentoVersion: null,
                        extensionStatus: VersionStatus.UNKNOWN,
                        extensionVersion: null,
                        extensionVersionCheckedAt: null,
                        consumerKey: response.data.consumer_key,
                        consumerSecret: response.data.consumer_secret,
                        baseUrl: response.data.base_url,
                        accessToken: response.data.access_token,
                        accessTokenSecret: response.data.access_token_secret,
                    }),
                    username: response.data.base_url
                };

                await appDispatch(
                    updateFeedAction(
                        feed.id ?? 0,
                        updatedFeed,
                        undefined,
                        siteId,
                        false
                    )
                );

                appDispatch(setSelectedWebsiteAction(siteId));
                setInstallStep(InstallSteps.SUCCESS);
            } catch (error) {
                setInstallStep(InstallSteps.ERROR);
            } finally {
                setIsSaving(false);
            }
        };

        const initialValues: FormData = {
            id: selectedWebsite.id + ' | ' + selectedWebsite.siteId,
            website: selectedWebsite.name,
            feed: firstFeed
        };

        return (
            <Container>
                <Formik
                    onSubmit={handleSubmit}
                    initialValues={initialValues}
                    validationSchema={() => validationSchema(translations)}
                >
                    {({ errors, values, touched, setFieldTouched, setFieldValue, handleSubmit, isSubmitting }) => {
                        return (
                            <>
                                <Form data-automationtestid='form'>
                                    <Box data-dialog="body">
                                        {
                                            installStep === InstallSteps.SUCCESS
                                            && <Success />
                                        }
                                        {
                                            installStep === InstallSteps.ERROR
                                            && <Error />
                                        }
                                        {
                                            installStep === InstallSteps.EXIST
                                            && <ConnectionExists
                                                handleSubmit={handleSubmit}
                                                values={values}
                                                isSubmitting={isSubmitting}
                                                newStoreBaseUrl={new URL(success_call_back as string).origin}
                                            />
                                        }
                                        {
                                            installStep === InstallSteps.CHOOSE_WEBSITE
                                            && <ChooseWebsite
                                                setFieldTouched={setFieldTouched}
                                                setFieldValue={setFieldValue}
                                                values={values}
                                                errors={errors}
                                                touched={touched}
                                                isSaving={isSaving}
                                            />
                                        }
                                    </Box>
                                </Form>
                            </>
                        );
                    }}
                </Formik>
            </Container>
        );
    };

export default AppInstallationForm;
