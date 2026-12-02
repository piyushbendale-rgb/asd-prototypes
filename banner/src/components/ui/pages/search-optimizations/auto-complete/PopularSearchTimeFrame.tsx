import { useState } from 'react';
import { Formik, Form, ErrorMessage } from 'formik';
import TextField from '@/components/ui/common/elements/input/TextField';
import SearchConfigurationName from '@/enums/search-configuration-name';
import SearchConfigurationType from '@/enums/search-configuration-type';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { useAppDispatch, useFeeds, useSearchConfigurations, useTranslation } from '@/store';
import { validationSchema } from '@/components/ui/pages/search-optimizations/auto-complete/validation-schema';
import { getSearchConfigurationsAction, createOrUpdateMultipleSearchConfigurationsAction } from '@/store/search-configurations/action';
import { Label, Container, Action } from '@/components/ui/pages/search-optimizations/auto-complete/styles/PopularSearchTimeFrame.style';

const PopularSearchTimeFrame = () => {
    const appDispatch = useAppDispatch();
    const { firstFeed } = useFeeds();
    const { translations } = useTranslation();
    const { searchConfigurations } = useSearchConfigurations();
    const [isEditing, setEditing] = useState(false);

    return (
        <Formik
            enableReinitialize
            initialValues={{
                popularSearchTimeFrame: searchConfigurations?.[SearchConfigurationName.AUTOCOMPLETE_ETL_WINDOW]?.value ?? '90'
            }}
            validationSchema={() => validationSchema(translations)}
            onSubmit={async (formData: { popularSearchTimeFrame: string }) => {
                try {
                    await appDispatch(createOrUpdateMultipleSearchConfigurationsAction([
                        {
                            type: SearchConfigurationType.INDEX,
                            feedId: firstFeed?.id ?? 0,
                            name: SearchConfigurationName.AUTOCOMPLETE_ETL_WINDOW,
                            value: formData.popularSearchTimeFrame
                        }
                    ],
                        translations.autoComplete!.popularSearchTimeFrameSuccessMessage
                    ));
                    setEditing(false);
                }
                catch (error) {
                    await appDispatch(getSearchConfigurationsAction());
                }
            }}
        >
            {({ errors, touched, values, handleSubmit, handleChange, resetForm, setFieldTouched }) => {
                return (
                    <Form
                        data-automationtestid='form'
                        style={{ width: '100%' }}
                    >
                        <Container locked={!isEditing}>
                            <Label>
                                <TextField
                                    variant="outlined"
                                    fullWidth
                                    sx={{ width: '792px' }}
                                    disabled={!isEditing}
                                    onClick={(e) => e.stopPropagation()}
                                    id="popularSearchTimeFrame"
                                    name="popularSearchTimeFrame"
                                    value={values.popularSearchTimeFrame}
                                    inputProps={{ maxLength: 2 }}
                                    onChange={(e) => {
                                        const raw = e.target.value.replace(/^0+(?=\d)/, '');
                                        handleChange({
                                            target: { name: 'popularSearchTimeFrame', value: raw }
                                        });
                                    }}
                                    onKeyDown={() => setFieldTouched('popularSearchTimeFrame')}
                                    error={(errors.popularSearchTimeFrame && touched.popularSearchTimeFrame) || false}
                                    helperText={<ErrorMessage name="popularSearchTimeFrame" />}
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
                                                    setEditing(false);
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
            }}
        </Formik>
    );
};

export default PopularSearchTimeFrame;
