
import * as React from 'react';
import { useTranslation } from '@/store';
import Box from '@/components/ui/common/elements/layout/Box';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { CampaignContextSelectFormData } from '@/store/campaign-editor/slice';
import { ErrorMessage, FormikHelpers, FormikErrors, FormikTouched, FormikValues } from 'formik';
import { FormControl } from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/styles/CampaignCreateForm.style';

const SegmentCampaignCreate: React.FC<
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
        const onChangeHandler = (index: number, value: string) => {
            const newItems = [...values.triggers.tags];
            const preText = value.length > 0 ? 'merch.segment/' : '';
            newItems[index] = { tag: preText + value };
            setFieldValue('triggers.tags', newItems);
        };

        const cleanedTags = (tag: string) => {
            if (values?.triggerType !== CampaignTriggerType.LANDING) {
                return tag?.includes('/') ? tag.split('/')[1] : tag;
            }
            return tag;
        };

        return (
            <Box>
                <Typography data-automationtestid='form-body-title'>
                    {translations.campaignCreate!.segmentFormTitle}
                </Typography>
                <Box mt={2}>
                    {
                        React.Children.toArray(values.triggers.tags.map(({ tag }: { tag: string }, index: number) => {
                            return (
                                <FormControl>
                                    <label htmlFor={`triggers.tags[${index}].tag`}>
                                        {translations.campaignCreate!.segmentFormLabel}
                                    </label>
                                    <TextField
                                        size='small'
                                        fullWidth
                                        type="text"
                                        variant="outlined"
                                        id={`triggers.tags[${index}].tag`}
                                        name={`triggers.tags[${index}].tag`}
                                        placeholder={translations.campaignCreate!.segmentFormPlaceholder}
                                        onKeyDown={() => setFieldTouched(`triggers.tags[${index}].tag`)}
                                        value={cleanedTags(tag)}
                                        error={Boolean(errors.triggers?.tags?.[index]) && Boolean(touched.triggers?.tags?.[index]?.tag)}
                                        helperText={<ErrorMessage name={`triggers.tags[${index}].tag`} />}
                                        onChange={(e) => {
                                            const sanitizedValue = e.target.value.toLowerCase().replace(/[^a-zA-Z0-9]+/g, '-').replace(/-{2,}/g, '-');
                                            onChangeHandler(index, sanitizedValue);
                                        }}
                                    />
                                </FormControl>
                            );
                        }))
                    }
                </Box>
            </Box>
        );
    };

export default SegmentCampaignCreate;
