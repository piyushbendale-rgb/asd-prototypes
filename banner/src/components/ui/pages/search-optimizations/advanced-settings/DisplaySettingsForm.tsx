import { useState } from 'react';
import { Formik, Form, ErrorMessage } from 'formik';
import SearchSettings from '@/models/SearchSettings';
import Box from '@/components/ui/common/elements/layout/Box';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import CustomCircleLoader from '@/components/ui/common/custom-circle-loader/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { getSearchSettingsAction, updateSearchSettingsAction } from '@/store/search-settings/action';
import { validationSchema } from '@/components/ui/pages/search-optimizations/advanced-settings/display-settings-form-validation-schema';
import { Label, Container, Action, TabContentBox, SubSectiontabs } from '@/components/ui/pages/search-optimizations/advanced-settings/styles/DisplaySettingsForm.style';

type FormData = Pick<SearchSettings, 'resultsPerPage'>;

const DisplaySettingsForm = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isEditing, setEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const { searchSettings } = useAppSelector((state: RootState) => state.searchSettingsState);

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            await appDispatch(updateSearchSettingsAction({
                ...searchSettings,
                resultsPerPage: Number(formData.resultsPerPage)
            }));
            setEditing(false);
            setIsSaving(false);
        }
        catch (error) {
            await appDispatch(getSearchSettingsAction());
        }
    };

    const initialValues: FormData = {
        resultsPerPage: searchSettings?.resultsPerPage ?? 0
    };

    return (
        <Formik
            enableReinitialize
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations)}
            onSubmit={handleSubmit}
        >
            {({ errors, touched, values, handleSubmit, handleChange, resetForm, setFieldTouched }) => {
                return (
                    <Form
                        data-automationtestid='form'
                        style={{ width: '100%' }}
                    >
                        <SubSectiontabs>
                            <TabContentBox>
                                <Box>
                                    <Typography>
                                        {translations.advancedSettings!.displaySettingsSearchResultsPerPage}
                                    </Typography>
                                </Box>
                            </TabContentBox>
                            <Container locked={!isEditing}>
                                <Label>
                                    <TextField
                                        variant='outlined'
                                        fullWidth
                                        sx={{ width: '500px' }}
                                        disabled={!isEditing}
                                        onClick={(e) => e.stopPropagation()}
                                        id='resultsPerPage'
                                        name='resultsPerPage'
                                        value={values.resultsPerPage}
                                        inputProps={{ maxLength: 3 }}
                                        onChange={handleChange}
                                        onKeyDown={() => setFieldTouched('resultsPerPage')}
                                        error={(errors.resultsPerPage && touched.resultsPerPage) || false}
                                        helperText={<ErrorMessage name='resultsPerPage' />}
                                    />

                                    <Action>
                                        <CustomCircleLoader isLoading={isSaving} />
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
                        </SubSectiontabs>
                    </Form>
                );
            }}
        </Formik>
    );
};

export default DisplaySettingsForm;
