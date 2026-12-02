import { Form, Formik } from 'formik';
import React, { useState } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { InstallSteps } from '@/enums/attentive-install-steps';
import { setSelectedWebsiteAction } from '@/store/websites/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import Error from '@/components/ui/pages/data-connectors/external-authorizations/attentive/install-attentive/Error';
import Success from '@/components/ui/pages/data-connectors/external-authorizations/attentive/install-attentive/Success';
import ChooseWebsite from '@/components/ui/pages/data-connectors/external-authorizations/attentive/install-attentive/ChooseWebsite';
import { validationSchema } from '@/components/ui/pages/data-connectors/external-authorizations/attentive/install-attentive/validation-schema';
import { Container } from '@/components/ui/pages/data-connectors/external-authorizations/attentive/install-attentive/styles/AppInstallationForm.style';

type FormData = { website: string, id: string };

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
        const { translations } = useTranslation();
        const [isSaving, setIsSaving] = useState(false);
        const appDispatch = useAppDispatch();

        const handleSubmit = async (formData: FormData) => {
            try {
                setIsSaving(true);
                const { id } = formData;
                const siteId = id.toString().split(' | ')[1];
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
        };

        return (
            <Container>
                <Formik
                    onSubmit={handleSubmit}
                    initialValues={initialValues}
                    validationSchema={() => validationSchema(translations)}
                >
                    {({ errors, values, touched, setFieldTouched, setFieldValue }) => {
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
