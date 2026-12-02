import React, { useState } from 'react';
import { getWindowItem } from '@/store/windowStore';
import { ErrorMessage, Form, Formik } from 'formik';
import Box from '@/components/ui/common/elements/layout/Box';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import TextHighlighter from '@/components/ui/common/text-highlighter/Index';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { copyCampaignAction, setCopyFormAction } from '@/store/campaign-editor/action';
import CopyWebsiteFormListBox from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/CopyWebsiteFormListBox';
import { validationSchema } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/copy-website-validation-schema';
import { FormControl, FormControlWrapper, IdBox, Information, LabelBox, Option } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/styles/CopyWebsiteForm.style';

type FormData = { website: string, id: string };

const CopyWebsiteForm: React.FC = () => {
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { websites, selectedWebsite } = useAppSelector((state: RootState) => state.websitesState);
    const [keyword, setKeyword] = useState(null as string | null);
    const websitesMapBySiteId = getWindowItem('websitesMapBySiteId');
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    const handleClose = () => appDispatch(setCopyFormAction({ type: 'CLOSE_COPY_FORM' }));

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            const siteId = formData.id.toString().split(' | ')[1];
            await appDispatch(copyCampaignAction(siteId));

            if (siteId !== selectedWebsite.siteId) {
                appDispatch(setCopyFormAction(
                    {
                        type: 'OPEN_WEBSITE_CHANGE_DIALOG',
                        activeWebsite: {
                            name: formData.website,
                            id: siteId
                        }
                    }
                ));
            } else {
                window.location.href = '/visual-merchandising/campaigns?edit=';
            }
            handleClose();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    const initialValues: FormData = {
        website: selectedWebsite.name,
        id: selectedWebsite.id + ' | ' + selectedWebsite.siteId,
    };

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations)}
            onSubmit={handleSubmit}
        >
            {({ errors, values, touched, setFieldTouched, setFieldValue }) => {
                return (
                    <>
                        <Form data-automationtestid='form'>
                            <Box data-dialog="body">
                                {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                                <FormControlWrapper>
                                    <Information>
                                        <Typography>{translations.campaignEditor!.copyFormInformationTitle}</Typography>
                                        <Typography>{translations.campaignEditor!.copyFormInformationSubtext}</Typography>
                                    </Information>
                                    <FormControl>
                                        <label htmlFor="website">
                                            {translations.campaignEditor!.copyFormCopyTextLabel}
                                        </label>
                                        <Autocomplete
                                            onInputChange={async (_, newInputValue, reason) => {
                                                if (reason === 'input') {
                                                    setKeyword(newInputValue);
                                                    await Promise.all([
                                                        setFieldValue('website', null),
                                                        setFieldValue('id', 0),
                                                    ]);
                                                    ['website', 'id'].forEach(field => setFieldTouched(field, true));
                                                }
                                            }}
                                            inputValue={values.website || keyword || ''}
                                            value={values.id ? { label: values.website, id: values.id } : null}
                                            onChange={async (_, value) => {
                                                const fieldValue = value as { id: number; label: string; };
                                                if (fieldValue) {
                                                    await Promise.all([
                                                        setFieldValue('website', fieldValue.label || ''),
                                                        setFieldValue('id', fieldValue.id || 0),

                                                    ]);
                                                    ['website', 'id'].forEach(field => setFieldTouched(field, false));
                                                    setKeyword(null);
                                                } else {
                                                    await Promise.all([
                                                        setFieldValue('website', null),
                                                        setFieldValue('id', 0),

                                                    ]);
                                                    ['website', 'id'].forEach(field => setFieldTouched(field, true));
                                                }
                                            }}
                                            isOptionEqualToValue={(option, value) => {
                                                return option.label === value.label && option.id === value.id;
                                            }}
                                            renderOption={(props, option) => (
                                                <Option {...props}>
                                                    <LabelBox><TextHighlighter text={option.label} keyword={keyword} /></LabelBox>
                                                    <IdBox> <TextHighlighter text={option.id.toString()} keyword={keyword} /></IdBox>
                                                </Option>
                                            )}
                                            filterOptions={(options, state) => {
                                                const keyword = state.inputValue.toLowerCase().trim();
                                                return options.filter(
                                                    (option) =>
                                                        option.label.toString().toLowerCase().includes(keyword) ||
                                                        option.id.toString().toLowerCase().includes(keyword)
                                                );
                                            }}
                                            options={websites
                                                .map((siteId) => ({
                                                    label: websitesMapBySiteId?.[siteId].name ?? '',
                                                    id: (websitesMapBySiteId?.[siteId].id ?? 0) + ' | ' + siteId
                                                }))
                                                .sort((a, b) => {
                                                    const selectedName = selectedWebsite.name.toLowerCase();

                                                    const aSelected = a.label.toLowerCase() === selectedName;
                                                    const bSelected = b.label.toLowerCase() === selectedName;

                                                    if (aSelected && !bSelected) return -1;
                                                    if (!aSelected && bSelected) return 1;

                                                    return a.label.localeCompare(b.label, undefined, {
                                                        sensitivity: 'base'
                                                    });
                                                })}
                                            ListboxComponent={CopyWebsiteFormListBox}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    fullWidth
                                                    size="small"
                                                    name="website"
                                                    variant="outlined"
                                                    value={values.website}
                                                    error={touched.website && Boolean(errors?.website ?? false)}
                                                    onKeyDown={() => {
                                                        ['website', 'id'].forEach(field => setFieldTouched(field));
                                                    }}
                                                    placeholder={translations.campaignEditor!.copyCampaignPlaceholder}
                                                    helperText={<ErrorMessage name={'website'} />}
                                                />
                                            )}
                                        />
                                    </FormControl>
                                </FormControlWrapper>
                            </Box>
                            {/* Dialog Action */}
                            <Box data-dialog="action">
                                <Button
                                    disabled={isSaving}
                                    variant="outlined"
                                    onClick={handleClose}
                                    data-automationtestid='form-discardbutton'
                                >
                                    {translations.campaignEditor!.copyFormDiscardButtonTextLabel}
                                </Button>
                                <SubmitButton
                                    isSaving={isSaving}
                                    data-automationtestid='form-savebutton'
                                >
                                    <Box>
                                        {translations.campaignEditor!.copyFormSaveButtonTextLabel}
                                    </Box>
                                </SubmitButton>
                            </Box>
                        </Form>
                    </>
                );
            }}
        </Formik>
    );
};

export default CopyWebsiteForm;
