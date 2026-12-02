import { useState } from 'react';
import { Formik, Form, ErrorMessage } from 'formik';
import TextField from '@/components/ui/common/elements/input/TextField';
import SearchConfigurationName from '@/enums/search-configuration-name';
import SearchConfigurationType from '@/enums/search-configuration-type';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { useAppDispatch, useFeeds, useSearchConfigurations, useTranslation } from '@/store';
import { minimumSyncPercentageValidationSchema } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/validation-schema';
import { getSearchConfigurationsAction, createOrUpdateMultipleSearchConfigurationsAction } from '@/store/search-configurations/action';
import { Label, Container, Action } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/styles/MinimumSyncPercentage.style';

const MinimumSyncPercentage = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { firstFeed } = useFeeds();
    const { searchConfigurations } = useSearchConfigurations();
    const [isEditing, setEditing] = useState(false);

    return (
        <Formik
            enableReinitialize
            initialValues={{
                minimumSyncPercentage: searchConfigurations?.[SearchConfigurationName.MINIMUM_SAFE_INDEX_PERCENTAGE]?.value ?? '75'
            }}
            validationSchema={() => minimumSyncPercentageValidationSchema(translations)}
            onSubmit={async (formData: { minimumSyncPercentage: string }) => {
                try {
                    await appDispatch(createOrUpdateMultipleSearchConfigurationsAction([
                        {
                            type: SearchConfigurationType.EMPTY,
                            feedId: firstFeed?.id ?? 0,
                            name: SearchConfigurationName.MINIMUM_SAFE_INDEX_PERCENTAGE,
                            value: formData.minimumSyncPercentage
                        }
                    ],
                        translations.adobeCommerce!.minimumSyncPercentageSuccessMessage
                    ));
                    setEditing(false);
                }
                catch (error) {
                    await appDispatch(getSearchConfigurationsAction());
                }
            }}
        >
            {({ errors, touched, values, handleSubmit, handleChange, resetForm }) => {
                return (
                    <Form
                        data-automationtestid='form'
                        style={{ width: '100%' }}
                    >
                        <Container locked={!isEditing}>
                            <Label>
                                <TextField
                                    size='small'
                                    variant='outlined'
                                    disabled={!isEditing}
                                    onClick={(e) => e.stopPropagation()}
                                    id='minimumSyncPercentage'
                                    name='minimumSyncPercentage'
                                    value={`${values.minimumSyncPercentage || ''}%`}
                                    onChange={(e) => {
                                        const raw = e.target.value.replace('%', '');
                                        handleChange({
                                            target: { name: 'minimumSyncPercentage', value: raw }
                                        });
                                    }}
                                    error={(errors.minimumSyncPercentage && touched.minimumSyncPercentage) || false}
                                    helperText={<ErrorMessage name='minimumSyncPercentage' />}
                                />
                                <Action>
                                    {isEditing ? (
                                        <>
                                            <IconButton
                                                icon='CheckCircleOutlined'
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleSubmit();
                                                }}
                                            />
                                            <IconButton
                                                icon='CancelOutlined'
                                                onClick={() => {
                                                    resetForm();
                                                }}
                                            />
                                        </>
                                    ) : (
                                        <IconButton
                                            icon='EditOutlined'
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setEditing(true);
                                            }}
                                        />
                                    )}
                                </Action>
                            </Label>
                        </Container>
                    </Form>
                );
            }
            }
        </Formik>
    );
};

export default MinimumSyncPercentage;
