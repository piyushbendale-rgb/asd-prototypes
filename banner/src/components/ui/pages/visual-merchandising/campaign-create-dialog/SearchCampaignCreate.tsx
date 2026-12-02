import * as React from 'react';
import { useTranslation } from '@/store';
import { MenuItem } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Grid from '@/components/ui/common/elements/layout/Grid';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { CampaignContextSelectFormData } from '@/store/campaign-editor/slice';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { ErrorMessage, FormikHelpers, FormikErrors, FormikTouched, FormikValues } from 'formik';
import { FormControl, InfoContainer } from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/styles/CampaignCreateForm.style';

const SearchCampaignCreate: React.FC<
    {
        setFieldValue: FormikHelpers<CampaignContextSelectFormData>['setFieldValue'],
        setFieldTouched: FormikHelpers<CampaignContextSelectFormData>['setFieldTouched'],
        errors: FormikErrors<CampaignContextSelectFormData>;
        touched: FormikTouched<CampaignContextSelectFormData>;
        values: FormikValues
    }
> = (
    {
        setFieldValue,
        setFieldTouched,
        touched,
        errors,
        values
    }
) => {
        const { translations } = useTranslation();
        const onChangeHandler = async (index: number, value: { value: string, type: string }) => {
            const newItems = [...values.triggers.queries];
            newItems[index] = value;
            await setFieldValue('triggers.queries', newItems);
            if (value.type === 'contains') await setFieldValue('triggerType', 'search-contains');
            if (value.type === 'exact') await setFieldValue('triggerType', 'search');
        };

        return (
            <Box>
                <Typography data-automationtestid='form-body-title'>
                    {translations.campaignCreate!.searchFormTitle}
                </Typography>
                <Box mt={2}>
                    {
                        React.Children.toArray(values.triggers.queries.map(({ value, type }: { value: string, type: string }, index: number) => {
                            return (
                                <>
                                    <Grid container spacing={6}>
                                        <Grid item xs={3}>
                                            <FormControl>
                                                <label htmlFor={`triggers.queries[${index}].type`}>
                                                    {translations.campaignCreate!.searchFormQueryLabel}
                                                </label>
                                                <StandardSelect
                                                    size='small'
                                                    variant="outlined"
                                                    id={`triggers.queries[${index}].type`}
                                                    name={`triggers.queries[${index}].type`}
                                                    value={type}
                                                    onChange={(e) => onChangeHandler(index, { value: value, type: e.target.value as string })}
                                                >
                                                    <MenuItem value="exact"> {translations.campaignCreate!.searchFormExactQueryLabel}</MenuItem>
                                                    <MenuItem value="contains"> {translations.campaignCreate!.searchFormContainsQueryLabel}</MenuItem>
                                                </StandardSelect>
                                            </FormControl>
                                        </Grid>

                                        <Grid item xs={9}>
                                            <FormControl>
                                                <label htmlFor={`triggers.queries[${index}].value`}>
                                                    {translations.campaignCreate!.searchFormValueLabel}
                                                </label>
                                                <TextField
                                                    size='small'
                                                    type="text"
                                                    variant="outlined"
                                                    id={`triggers.queries[${index}].value`}
                                                    name={`triggers.queries[${index}].value`}
                                                    placeholder={translations.campaignCreate!.searchFormValuePlacehodler}
                                                    onKeyDown={() => setFieldTouched(`triggers.queries[${index}].value`)}
                                                    value={value}
                                                    error={Boolean(errors.triggers?.queries?.[index]) && Boolean(touched.triggers?.queries?.[index]?.value)}
                                                    helperText={<ErrorMessage name={`triggers.queries[${index}].value`} />}
                                                    onChange={(e) => {
                                                        const sanitizedValue = e.target.value.toLowerCase().replace(/^\s+/, '').replace(/\s{2,}/g, ' ').replace(/\s+\./g, '');
                                                        onChangeHandler(index, { value: sanitizedValue, type: type });
                                                    }}
                                                />
                                            </FormControl>
                                        </Grid>
                                    </Grid>
                                    {
                                        type === 'contains'
                                        && <InfoContainer>
                                            <Typography>{translations.campaignEditor!.queryContainsProductDescription}</Typography>
                                        </InfoContainer>
                                    }
                                </>
                            );
                        }))
                    }
                </Box>
            </Box>
        );
    };

export default SearchCampaignCreate;
