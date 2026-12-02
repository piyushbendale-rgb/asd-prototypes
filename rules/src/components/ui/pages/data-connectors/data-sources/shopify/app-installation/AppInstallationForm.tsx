import { Feed } from '@/models/Feeds';
import { Form, Formik } from 'formik';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { updateFeedAction } from '@/store/feeds/action';
import { FeedFormatType } from '@/enums/feed-format-type';
import Box from '@/components/ui/common/elements/layout/Box';
import { setSelectedWebsiteAction } from '@/store/websites/action';
import { InstallSteps } from '@/enums/shopify-app-installation-steps';
import { removeStoreConfigurationAction } from '@/store/store-configuration/action';
import { RootState, useAppDispatch, useAppSelector, useFeeds, useTranslation } from '@/store';
import Error from '@/components/ui/pages/data-connectors/data-sources/shopify/app-installation/Error';
import { getShopifyAccessTokenAction, verifyIsShopifyConnectedAction } from '@/store/shopify-etl/action';
import Success from '@/components/ui/pages/data-connectors/data-sources/shopify/app-installation/Success';
import ChooseWebsite from '@/components/ui/pages/data-connectors/data-sources/shopify/app-installation/ChooseWebsite';
import ConnectionExists from '@/components/ui/pages/data-connectors/data-sources/shopify/app-installation/ConnectionExists';
import { validationSchema } from '@/components/ui/pages/data-connectors/data-sources/shopify/app-installation/validation-schema';
import { Container } from '@/components/ui/pages/data-connectors/data-sources/shopify/app-installation/styles/AppInstallationForm.style';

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
        const { storeConfigurations } = useAppSelector((state: RootState) => state.storeConfigurationsState);
        const firstFeed = useFeeds().firstFeed;
        const { translations } = useTranslation();
        const [isSaving, setIsSaving] = useState(false);
        const appDispatch = useAppDispatch();
        const router = useRouter();
        const { shop, code } = router.query;

        // TODO: Once auth is ready, integrate Formik to handle password saving
        const handleSubmit = async (formData: FormData) => {
            try {
                setIsSaving(true);

                const { feed, id } = formData;
                const siteId = id.toString().split(' | ')[1];

                if (
                    feed.username !== ''
                    && installStep !== InstallSteps.EXIST
                    && shop !== feed.username
                ) {
                    setInstallStep(InstallSteps.EXIST);
                    return;
                }
                else if (feed.username === shop && installStep !== InstallSteps.EXIST) {
                    const connectionStatus = await appDispatch(verifyIsShopifyConnectedAction(siteId, feed));
                    if (connectionStatus.toString() === 'active') {
                        appDispatch(setSelectedWebsiteAction(siteId));
                        setInstallStep(InstallSteps.SUCCESS);
                        return;
                    }
                }

                const token = await appDispatch(getShopifyAccessTokenAction(code as string, shop as string));

                const updatedFeed: Feed = {
                    ...feed,
                    format: FeedFormatType.SHOPIFY,
                    username: shop as string,
                    password: token.toString(),
                    shopifyElevatedToken: null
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

                await Promise.all(
                    storeConfigurations
                        ?.filter(s => s.feedId === firstFeed.id && !s.deletedAt)
                        ?.map(s => appDispatch(removeStoreConfigurationAction(s.id ?? 0))) ?? []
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
                                                shop={shop as string}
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
