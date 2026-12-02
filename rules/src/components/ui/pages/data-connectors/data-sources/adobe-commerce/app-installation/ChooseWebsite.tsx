import React, { useState } from 'react';
import { getWindowItem } from '@/store/windowStore';
import { getFeedsAction } from '@/store/feeds/action';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import TextHighlighter from '@/components/ui/common/text-highlighter/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import ChooseWebsiteListBox from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/app-installation/ChooseWebsiteListBox';
import { Container, FormControl, IdBox, LabelBox, Option } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/app-installation/styles/ChooseWebsite';

type FormData = { website: string, id: string };

const ChooseWebsite: React.FC<
    {
        isSaving: boolean
        values: FormikValues
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        setFieldValue: FormikHelpers<FormData>['setFieldValue'],
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'],
    }
> = (
    {
        errors,
        values,
        touched,
        isSaving,
        setFieldValue,
        setFieldTouched,
    }
) => {
        const { translations } = useTranslation();
        const { websites, selectedWebsite } = useAppSelector((state: RootState) => state.websitesState);
        const [keyword, setKeyword] = useState(null as string | null);
        const websitesMapBySiteId = getWindowItem('websitesMapBySiteId');
        const appDispatch = useAppDispatch();

        return (
            <Container>

                <Typography>{translations.adobeCommerce!.appInstallationChooseWebsiteTitle}</Typography>
                <Typography>{translations.adobeCommerce!.appInstallationChooseWebsiteSubtitle}</Typography>
                <FormControl>
                    <label htmlFor="website">
                        {translations.adobeCommerce!.appInstallationChooseWebsiteFormTitle}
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
                                const feed = await appDispatch(getFeedsAction(fieldValue.id.toString().split(' | ')[1]));
                                setFieldValue('feed', feed);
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
                        renderOption={(props, option) => {
                            const { key, ...rest } = props;
                            return (
                                <Option key={key} {...rest}>
                                    <LabelBox>
                                        <TextHighlighter text={option.label} keyword={keyword} />
                                    </LabelBox>
                                    <IdBox>
                                        <TextHighlighter text={option.id.toString()} keyword={keyword} />
                                    </IdBox>
                                </Option>
                            );
                        }}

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
                        ListboxComponent={ChooseWebsiteListBox}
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
                                placeholder={translations.adobeCommerce!.appInstallationChooseWebsitePlaceholder}
                                helperText={<ErrorMessage name={'website'} />}
                            />
                        )}
                    />
                </FormControl>
                <Box data-dialog="action">
                    <SubmitButton
                        isSaving={isSaving}
                        data-automationtestid='form-savebutton'
                        endIcon={<Icons.ArrowForward />}
                    >
                        {translations.adobeCommerce!.appInstallationConnectWebsiteButtonLabel}
                    </SubmitButton>
                </Box>
            </Container>
        );
    };

export default ChooseWebsite;
