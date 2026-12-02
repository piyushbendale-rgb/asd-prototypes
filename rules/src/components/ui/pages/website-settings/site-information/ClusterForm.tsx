import { Form, Formik } from 'formik';
import React, { useState } from 'react';
import { setOpenDialog } from '@/store/clusters/slice';
import Box from '@/components/ui/common/elements/layout/Box';
import DialogCard from '@/components/ui/common/dialog-card/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import FormHelperText from '@/components/ui/common/elements/form/FormHelperText';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import ScrollToFormValidationError from '@/components/ui/common/scroll-to-form-validation-error/Index';
import { getClustersAction, toggleOpenDialogAction, updateClusterDesignationsAction } from '@/store/clusters/action';
import { validationSchema } from '@/components/ui/pages/website-settings/site-information/validation-schema-Cluster-form';
import { ClusterCard, SubTitle, ClusterCardDescription, SubmitButton, ErrorText } from '@/components/ui/pages/website-settings/site-information/styles/ClusterForm.style';

type FormData = { selectedClusterDesignationIds: number[] }

const ClusterForm: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const { clusters, clusterDesignations } = useAppSelector((state: RootState) => state.clustersState);

    const handleSubmit = async (formData: FormData) => {
        try {
            // Cluster ID 1 represents the default cache cluster.
            // This is assigned when Personalization Generator is disabled.
            const defaultClusterId = 1;

            // This is the Personalized Cache cluster ID.
            // When Personalization Generator is enabled, this gets set by default.
            const personalizedCacheClusterId = 2;

            setIsSaving(true);
            await appDispatch(updateClusterDesignationsAction({
                clusterIds: [
                    ...new Set([
                        clusterDesignations?.clusterIds?.includes(personalizedCacheClusterId) ? personalizedCacheClusterId : defaultClusterId,
                        ...formData.selectedClusterDesignationIds
                    ])
                ]
            }));
            appDispatch(setOpenDialog(false));
        } catch (error) {
            await appDispatch(getClustersAction());
        } finally {
            setIsSaving(false);
        }
    };

    const initialValues: FormData = {
        selectedClusterDesignationIds: clusters
            ?.filter(cluster => clusterDesignations?.clusterIds?.includes(cluster.id))
            .map(cluster => cluster.id) ?? [],
    };

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema(translations)}
            onSubmit={handleSubmit}
        >
            {({ values, setFieldValue, touched, errors }) => (
                <Form data-automationtestid='form'>
                    <ScrollToFormValidationError />
                    {/* Dialog Action */}
                    <Box data-dialog="body">
                        <SubTitle>
                            {translations.clusters!.clusterFormSubTitle}
                        </SubTitle>
                        <ClusterCard>
                            {clusters
                                .map((item) => {
                                    const isSelected = values.selectedClusterDesignationIds.includes(item.id);
                                    const toggleSelection = () => {
                                        if (isSelected) {
                                            setFieldValue(
                                                'selectedClusterDesignationIds',
                                                values.selectedClusterDesignationIds.filter(id => id !== item.id)
                                            );
                                        } else {
                                            setFieldValue('selectedClusterDesignationIds', [...values.selectedClusterDesignationIds, item.id]);
                                        }
                                    };

                                    return (
                                        <DialogCard
                                            key={item.id}
                                            isSelected={isSelected}
                                            data-automationtestid='form-card'
                                            onClick={toggleSelection}
                                            header={{
                                                style: { padding: 0 },
                                                title: item.name
                                            }}
                                        >
                                            <ClusterCardDescription
                                                data-automationtestid='form-card-subtitle'>
                                                {item.region}
                                            </ClusterCardDescription>
                                        </DialogCard>
                                    );
                                })}
                        </ClusterCard>
                        <ErrorText>
                            {touched.selectedClusterDesignationIds && errors.selectedClusterDesignationIds && (
                                <FormHelperText className='Mui-error'>{errors.selectedClusterDesignationIds}</FormHelperText>
                            )}
                        </ErrorText>
                    </Box>
                    {/* Dialog Action */}
                    <Box data-dialog="action">
                        <Button
                            disabled={isSaving}
                            variant="outlined"
                            onClick={() => appDispatch(toggleOpenDialogAction(false))}
                            data-automationtestid='form-discardbutton'
                        >
                            {translations.clusters!.clusterFormCancelButtonText}
                        </Button>
                        <SubmitButton
                            isSaving={isSaving}
                            disabled={Boolean(touched.selectedClusterDesignationIds && errors.selectedClusterDesignationIds)}
                            data-automationtestid='form-savebutton'
                        >
                            <Box>
                                {translations.clusters!.clusterFormUpdateButtonText}
                            </Box>
                        </SubmitButton>
                    </Box>
                </Form>
            )}
        </Formik>
    );
};

export default ClusterForm;
